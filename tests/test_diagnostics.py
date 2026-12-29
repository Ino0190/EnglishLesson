"""Run with Python Playwright and Chromium: python3 tests/test_diagnostics.py"""
import os
import unittest
from pathlib import Path

from playwright.sync_api import sync_playwright

APP = (Path(__file__).resolve().parents[1] / "index.html").as_uri()


class DiagnosticsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.driver = sync_playwright().start()
        cls.browser = cls.driver.chromium.launch(
            channel=os.getenv("BROWSER_CHANNEL") or None,
            chromium_sandbox=True,
            args=["--mute-audio", "--disable-background-networking"],
        )

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.driver.stop()

    def open_app(self):
        context = self.browser.new_context(reduced_motion="reduce", timezone_id="Asia/Tokyo")
        self.addCleanup(context.close)
        context.route("http**://**/*", lambda route: route.abort())
        context.add_init_script("""let seed=263;
            Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        """)
        page = context.new_page()
        page.set_default_timeout(5000)
        page.clock.set_fixed_time("2026-03-01T12:00:00+09:00")
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.goto(APP)
        self.addCleanup(self.assertEqual, errors, [])
        return page

    def test_grammar_confidence(self):
        for sure, correct, expected in [(True, True, 6), (False, True, 6), (True, False, 0)]:
            with self.subTest(sure=sure, correct=correct):
                page = self.open_app()
                page.locator("#homeMain").click()
                while page.locator("#s-test").is_visible():
                    choice = page.evaluate("""right=>{
                        const q=S.current;return q.ch[right?q.a:(q.a+1)%q.ch.length]
                    }""", correct)
                    page.locator("#choices").get_by_text(choice, exact=True).click()
                    page.locator("#qConfidence button").nth(0 if sure else 1).click()
                    page.locator("#nextWrap button").click()
                self.assertEqual(page.evaluate("S.result.level"), expected)
                self.assertEqual(page.locator("#rHead").inner_text(), "今回解けた文法の範囲")
                self.assertEqual(page.evaluate("S.answered.some(a=>a.phase==='C')"), not sure)
                if not sure:
                    self.assertTrue(page.evaluate("Object.values(mapLoad().s).every(r=>r.st==='unsure' && r.due==='2026-03-02')"))

    def test_reading_to_next_day(self):
        page = self.open_app()
        page.locator("#s-intro button").filter(has_text="調べる →").click()
        page.locator('#s-check button[onclick="startReading()"]').click()
        seen = []
        for _ in range(3):
            seen.append(page.evaluate("RD.cur.id"))
            questions = page.evaluate("RD.cur.questions.map(q=>[q.type,q.answer])")
            for i, (kind, ans) in enumerate(questions):
                self.assertFalse(page.locator("#rdJaBtn").is_visible())
                self.assertEqual(page.locator("#rdQs .explain:visible").count(), 0)
                if kind == "指示語":
                    ans = (ans + 1) % 4
                page.locator("#rdQs .rq").nth(i).locator(f'button[data-i="{ans}"]').click()
            self.assertTrue(page.locator("#rdJaBtn").is_visible())
            self.assertEqual(page.locator("#rdQs .explain:visible").count(), 4)
            page.locator("#rdNextBtn").click()
        result = page.locator("#rrTypes .bar").filter(has_text="指示語").inner_text()
        self.assertIn("0/1", result)
        self.assertIn("別の文章で再確認", result)
        self.assertIn("一文要約", page.locator("#rrPlan").inner_text())
        self.assertEqual(page.evaluate("dueReadingItems().length"), 0)
        page.clock.set_fixed_time("2026-03-02T12:00:00+09:00")
        page.reload()
        self.assertIn("指示語", page.locator("#homeMainS").inner_text())
        page.locator("#homeMain").click()
        follow_up = page.evaluate("TY.cur.passage.id")
        self.assertNotIn(follow_up, seen)
        answer = page.evaluate("(TY.cur.question.answer+1)%4")
        page.locator(f'#tyChoices button[data-i="{answer}"]').click()
        self.assertIn("根拠", page.locator("#tyExplain").inner_text())
        page.locator("#tyNextWrap button").click()
        draft = "The author explains the main idea."
        page.locator("#tyDraft").fill(draft)
        page.reload()
        page.locator("#homeMain").click()
        self.assertEqual(page.locator("#tyDraft").input_value(), draft)
        page.locator("#tyModelBtn").click()
        page.locator("#tyComplete").click()
        self.assertEqual(page.evaluate("dueReadingItems().length"), 0)
        self.assertEqual(page.evaluate("TY.n"), 0)
        page.clock.set_fixed_time("2026-03-03T12:00:00+09:00")
        page.reload()
        page.locator("#homeMain").click()
        self.assertNotIn(page.evaluate("TY.cur.passage.id"), seen + [follow_up])
        answer = page.evaluate("TY.cur.question.answer")
        page.locator(f'#tyChoices button[data-i="{answer}"]').click()
        self.assertNotIn("指示語", page.evaluate("readingPlan().tasks"))
        self.assertIn("別の文章で「指示語」に正解", page.locator("#tyExplain .stamp-earned").inner_text())
        self.assertEqual(len(page.evaluate("passportDays()")), 2)

    def test_explanation_for_each_distractor(self):
        page = self.open_app()
        problems = page.evaluate("""()=>BANK.flatMap(q=>{
            const note=grammarNote(q);
            return q.ch.filter((c,i)=>i!==q.a && !note?.choices[c]?.trim()).map(c=>q.id+' '+c);
        })""")
        self.assertEqual(problems, [])
        page.locator("#homePerfectLab summary").click()
        for when, phrase in [("昨夜8時", "had done"), ("明日の8時", "will have done"), ("今", "have done")]:
            page.locator("#homePerfectLab").get_by_role("button", name=when, exact=True).click()
            self.assertIn(phrase, page.locator("#homePerfectLab [lang=en]").inner_text())
        page.locator("#homeMain").click()
        # Pin one item so the same two tenses are compared through all three answering screens.
        page.evaluate("render(BANK.find(q=>q.id==='PERF-L4-001'))")
        page.locator("#choices").get_by_text("has already started", exact=True).click()
        page.locator("#qConfidence button").first.click()
        for box in ["#explain", "#rMissed", "#stExplain", "#tyExplain"]:
            if box == "#rMissed":
                page.evaluate("finishTest()")
            elif box == "#stExplain":
                page.evaluate("startFormReview('')")
                page.locator("#stChoices").get_by_text("has already started", exact=True).click()
            elif box == "#tyExplain":
                page.evaluate("""()=>{const q=BANK.find(q=>q.id==='PERF-L4-001');
                    openToday([{k:'gram',q,skill:q.skill}],new Set(),new Set())}""")
                page.locator("#tyChoices").get_by_text("has already started", exact=True).click()
            self.assertIn("今、映画はもう始まっている", page.locator(box).inner_text())
            self.assertIn("到着した時点", page.locator(box).inner_text())
            page.locator(box).locator("summary").click()
            page.locator(box).get_by_role("button", name="昨夜8時").click()
            self.assertIn("had done my homework", page.locator(box+" .time-example").inner_text())

    def test_passport_pages_and_reading_mission(self):
        page = self.open_app()
        page.set_viewport_size({"width": 375, "height": 812})
        page.evaluate("""()=>{for(let i=1;i<=4;i++){
          localStorage.setItem(STAMP_PREFIX+'2026-02-0'+i,JSON.stringify({kind:'write',detail:'英作文を自己確認した'}));
        }}""")
        page.reload()
        self.assertEqual(page.locator("#passportStamps button").count(), 4)
        page.locator("#passportQuest").click()
        page.locator("#tdDoneWrap button").click()
        for row in page.locator("#tdQs .rq").all():
            row.locator("button.choice").first.click()
        page.locator('#tdRateWrap button[onclick^="tdRate("]').first.click()
        self.assertIn("1ページ完成", page.locator("#tdNextMsg .stamp-earned").inner_text())
        page.reload()
        self.assertIn("累計 5個", page.locator("#passportTotal").inner_text())
        self.assertFalse(page.locator("#passportQuest").is_visible())
        page.clock.set_fixed_time("2026-03-07T12:00:00+09:00")
        page.reload()
        page.get_by_text("案内を読んで英語で返信", exact=True).click()
        page.locator("#tyChoices").get_by_text("9:00", exact=True).click()
        page.locator("#tyNextWrap button").click()
        page.locator("#tyDraft").fill("Take the nine o'clock bus. We can get there by 9:25.")
        page.locator("#tyModelBtn").click()
        page.locator("#tyComplete").click()
        page.reload()
        self.assertIn("2 / 2", page.locator("#passportPage").inner_text())
        page.locator("#passportPrev").click()
        self.assertEqual(page.locator("#passportStamps button").count(), 5)
        page.locator("#passportStamps button").first.click()
        self.assertIn("2/1", page.locator("#passportDetail").inner_text())
        page.locator("#passportNext").click()
        self.assertIn("英作文を自己確認", page.locator("#passportDetail").inner_text())
        self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    def test_grammar_recovery_stamp(self):
        page = self.open_app()
        page.evaluate("""()=>{localStorage.setItem('ed_gram_level','4');
            mapSave({s:{'過去完了':{st:'learning',at:'2026-02-27',due:'2026-03-01',lv:4}}})}""")
        page.reload()
        self.assertIn("過去完了", page.locator("#passportQuest").inner_text())
        page.locator("#passportQuest").click()
        correct = page.evaluate("TY.cur.q.a")
        page.locator(f'#tyChoices button[data-i="{correct}"]').click()
        self.assertIn("過去完了", page.locator("#tyExplain .stamp-earned").inner_text())
        page.reload()
        self.assertEqual(page.locator("#passportStamps button").count(), 1)
        self.assertIn("再挑戦", page.locator("#passportStamps").inner_text())

    def test_exchange(self):
        page = self.open_app()
        page.set_viewport_size({"width": 390, "height": 844})
        page.get_by_text("案内を読んで英語で返信", exact=True).click()
        self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        page.locator("#tyChoices").get_by_text("9:00", exact=True).click()
        page.locator("#tyNextWrap button").click()
        self.assertTrue(page.locator("#tyModelBtn").is_disabled())
        page.locator("#tyDraft").fill("Let's take the nine o'clock bus. We'll get there in time.")
        page.locator("#tyModelBtn").click()
        self.assertIn("9:25", page.locator("#tyModel").inner_text())
        page.locator("#tyComplete").click()
        page.locator("#tyNextWrap button").click()
        self.assertIn("英作文 1件を自己確認", page.locator("#tyDoneMsg").inner_text())

    def test_curriculum_and_legacy_map(self):
        page = self.open_app()
        self.assertTrue(page.evaluate("""BANK.every(q=>q.lv>3 || !['関係副詞','関係代名詞whose'].includes(q.skill))"""))
        self.assertEqual(page.evaluate("fullSentence(BANK.find(q=>q.id==='VERB-L2-005'))"), "I enjoy listening to music every day.")
        self.assertFalse(page.evaluate("BANK.find(q=>q.id==='NOSO-L6-001').ch.includes('did I arrive')"))
        page.evaluate("""localStorage.setItem(MAP_KEY,JSON.stringify({s:{
            '語彙':{st:'known',lv:1,seen:['VOCAB-L1-001']},
            '関係代名詞':{st:'learning',lv:3,seen:['REL-L3-006']}
        }}))""")
        page.reload()
        page.locator('#s-intro button[onclick="startMap()"]').click()
        self.assertEqual(page.evaluate("mapLoad().s['中1の語彙'].st"), "known")
        self.assertFalse(page.evaluate("!!mapLoad().s['高3の語彙']"))
        self.assertEqual(page.evaluate("mapLoad().s['関係代名詞whose'].lv"), 4)


if __name__ == "__main__":
    unittest.main(verbosity=2)
