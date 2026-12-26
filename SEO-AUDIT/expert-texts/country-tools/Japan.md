# Japan: country tools, for a tax expert

Copied from the site files on 26 December 2026. **No qualified expert has checked this text.** Please write "correct" or the change under each part. Example figures depend on the assumptions written on the page.

## income-tax

Page: `/en-us/countries/jp/income-tax`

Two deductions turn salary into taxable income. The employment income deduction comes from the official 2026 salary table and is at least ¥740,000. The basic deduction depends on income: ¥1,040,000 up to ¥4,890,000, then smaller. Social insurance you actually paid is subtracted as well, if you enter it. Taxable income is rounded down to a full ¥1,000, national rates are applied, and the 2.1% reconstruction tax is added. With ¥6,000,000 of pay and no premiums entered, taxable income is ¥3,320,000 and the tax is ¥241,466.

**Does this include resident tax?** No. Local resident tax is a separate assessment and is not estimated here. The ¥241,466 shown for ¥6,000,000 is national income tax with the reconstruction tax included.

**What happens when I enter my social insurance?** Your tax falls, because those premiums are deductible. Entering ¥900,000 on ¥6,000,000 of pay lowers the tax from ¥241,466 to ¥147,534. Use the yearly total from your own records; the tool does not estimate it.

### Same page in ja-jp

扶養のない給与所得者の、2026年分の所得税を試算します。年収600万円で社会保険料を0円のままにすると、課税所得は332万円、復興特別所得税を含む税額は241,466円です。社会保険料を入力すると、税額は下がります。住民税は含まれていません。

年収から給与所得控除を引いて給与所得を出し、基礎控除と、入力した社会保険料を差し引きます。例では、600万円−164万円−104万円で、課税所得は332万円です。千円未満は切り捨てます。330万円以上695万円未満の税率は20%、速算表の控除額は427,500円なので、所得税は236,500円になります。これに2.1%の復興特別所得税を加え、1円未満を切り捨てると241,466円です。

**2026年は、年収いくらから所得税がかかりますか？** 給与だけで、ほかの控除がない場合、年収178万円までは所得税がかかりません。給与所得控除74万円と基礎控除104万円を合わせた額です。住民税の基準はこれとは別です。

**社会保険料を払うと、所得税はどれくらい減りますか？** 支払った額が所得から引かれます。年収600万円で年90万円を払ったと仮定すると、課税所得は332万円から242万円になり、所得税等は241,466円から147,534円に減ります。

**給与から引かれた税額と違うのはなぜですか？** 毎月の源泉徴収は概算で、年末調整で1年分の税額に直します。扶養、配偶者、生命保険料、住宅ローンなどの控除がある場合も、このツールの結果とは差が出ます。

Expert: 

## salary

Page: `/en-us/countries/jp/salary`

Japanese take-home pay depends on two amounts the tool asks you for: social insurance you actually paid and the resident tax you were assessed. Only national income tax, with its 2.1% reconstruction tax, is calculated. For ¥6,000,000 of salary with ¥900,000 of social insurance and ¥300,000 of resident tax, national tax is ¥147,534. The year leaves ¥4,652,466, an average of ¥387,706 a month. The model is a single employee without dependents who lives in Japan for all of 2026.

**Why doesn't the tool estimate resident tax?** It is assessed locally and cannot be read from national taxable income. Enter the yearly amount from your notice. It lowers take-home pay but does not change national income tax.

**Do social insurance payments lower the tax?** Yes. They are deducted before national tax is worked out. In the example, ¥900,000 of premiums leaves ¥2,420,000 of taxable income from a ¥6,000,000 salary.

### Same page in ja-jp

年収600万円、社会保険料が年90万円、住民税が年30万円なら、2026年の手取りは約465万円、月平均で約38.8万円です。所得税等は147,534円になります。扶養のない給与所得者の試算です。社会保険料と住民税は、ご自身の実際の年額に置き換えてください。

まず年収から給与所得控除を引きます。年収600万円なら控除は164万円で、給与所得は436万円です。ここから2026年分の基礎控除104万円と、入力した社会保険料90万円を引き、千円未満を切り捨てると、課税所得は242万円です。所得税の速算表（税率10%、控除額97,500円）を当てはめると144,500円、2.1%の復興特別所得税を加えて147,534円です。最後に、所得税等、社会保険料、住民税を年収から引くと、手取りは4,652,466円になります。

**社会保険料と住民税を0円にすると、どうなりますか？** 実際より手取りが多く表示されます。年収600万円で両方を0円にすると、所得税等は241,466円、差し引き後は5,758,534円です。それぞれ90万円と30万円を入れた場合の手取り4,652,466円より、110万円以上多くなります。

**社会保険料と住民税の年額は、どこで分かりますか？** 社会保険料は源泉徴収票の「社会保険料等の金額」、住民税は毎年5〜6月ごろに届く税額の決定通知書で確認できます。1か月分を12倍するだけでは、賞与の分が抜けることがあります。

**ボーナスは年収に含めますか？** 含めます。税金と社会保険料を引く前の、1年間の給与と賞与の合計を入れてください。表示される月額は12で割った平均なので、毎月の給与明細の額とは違います。

Expert: 

## social-security

Page: `/en-us/countries/jp/social-security`

This is a one-month calculation for Tokyo, not a yearly estimate. It uses two assessed bases that you select, one for health and one for pension, plus your actual wages for unemployment insurance. The employee pays half of the 9.85% health rate, half of the 0.23% child support rate and half of the 18.3% pension rate, then 0.5% of wages. With all amounts at ¥300,000, the items are ¥14,775, ¥345, ¥27,450 and ¥1,500, which add up to ¥44,070. Bonuses are excluded.

**What changes when I turn 40?** Long-term care insurance is added between ages 40 and 64. Half of the 1.62% rate raises the example from ¥44,070 to ¥46,500 a month.

**Can I multiply the result by 12?** No. The rates are for April to December 2026, and earlier months used different ones. The tool also covers only the Tokyo branch of Kyokai Kenpo, not other prefectures or insurers.

### Same page in ja-jp

東京で働く人の1か月分を計算します。健康保険と厚生年金の標準報酬月額を選び、雇用保険のために実際の賃金を入力してください。すべて300,000円なら、本人負担は44,070円です。40歳から64歳までは介護保険が加わり、46,500円になります。料率は2026年4月から12月までのもので、賞与は含みません。

Expert: 
