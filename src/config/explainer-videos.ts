import "server-only";

import { LOCALES, type LocaleCode } from "@/config/locales";

/** A silent clip. `description` is its text alternative, so it covers everything the clip shows. */
export type ExplainerVideo = {
  /** Base name of the .mp4 and .webp poster in public/videos. */
  file: string;
  title: string;
  description: string;
  seconds: number;
};

type Clips = Record<"loan" | "tax" | "percentage", ExplainerVideo>;

export const VIDEO_SIZE = { width: 1280, height: 720 } as const;
export const VIDEOS_UPLOADED = "2026-12-24T00:00:00+00:00";

const US: Clips = {
  loan: {
    file: "loan-en-us",
    title: "How a loan payment splits between interest and principal",
    description:
      "A $10,000 loan at 10% a year over 3 years costs $322.67 a month. In the first payment, $83.33 is interest ($10,000 × 10% ÷ 12) and the other $239.34 is principal. A bar chart then runs through all 36 payments. The balance falls each month, so interest shrinks and principal grows. The last payment is $2.67 interest and $320.00 principal. Total interest is $1,616.19.",
    seconds: 24,
  },
  tax: {
    file: "tax-en-us",
    title: "How to add and remove 7% sales tax",
    description:
      "To add 7% sales tax to $80, multiply by 1.07. The tax is $5.60 and the total is $85.60. To remove it, divide $85.60 by 1.07 to get back to $80. Taking 7% off $85.60 gives $79.61, which is wrong, because the tax was worked out on $80. The 7% rate is an example. Rates depend on where you buy.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-en-us",
    title: "Percentage change, and why a rise and an equal fall do not cancel",
    description:
      "Going from $50 to $65 is a change of $15. Divide by the starting $50 and multiply by 100 to get 30%. Next, $80 rises 25% to $100, then falls 25% to $75, not $80. The fall is 25% of a bigger number, so it takes off $25 after adding only $20. The result is 6.25% below the start. Undoing a 25% rise takes a 20% fall.",
    seconds: 24,
  },
};

const GB: Clips = {
  loan: {
    file: "loan-en-gb",
    title: "How a loan repayment splits between interest and capital",
    description:
      "A £10,000 loan at 7% a year over 5 years costs £198.01 a month. In the first repayment, £58.33 is interest (£10,000 × 7% ÷ 12) and the other £139.68 is capital. A bar chart then runs through all 60 repayments. The balance falls each month, so interest shrinks and capital grows. The last repayment is £1.15 interest and £196.86 capital. Total interest is £1,880.72.",
    seconds: 24,
  },
  tax: {
    file: "tax-en-gb",
    title: "How to add and remove 20% VAT",
    description:
      "To add 20% VAT to £80, multiply by 1.2. The VAT is £16 and the total is £96. To remove it, divide £96 by 1.2 to get back to £80. Taking 20% off £96 gives £76.80, which is wrong, because the VAT was worked out on £80. For the 5% reduced rate, use 1.05 instead of 1.2.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-en-gb",
    title: "Percentage change, and why a rise and an equal fall do not cancel",
    description:
      "Going from £80 to £92 is a change of £12. Divide by the starting £80 and multiply by 100 to get 15%. Next, £50 rises 20% to £60, then falls 20% to £48, not £50. The fall is 20% of a bigger number, so it takes off £12 after adding only £10. The result is 4% below the start. Undoing a 20% rise takes a fall of about 16.7%.",
    seconds: 24,
  },
};

const DE: Clips = {
  loan: {
    file: "loan-de-de",
    title: "Wie sich eine Kreditrate auf Zinsen und Tilgung verteilt",
    description:
      "Ein Kredit über 10.000 € zu 6 % pro Jahr kostet bei 5 Jahren Laufzeit 193,33 € im Monat. In der ersten Rate stecken 50,00 € Zinsen (10.000 € × 6 % ÷ 12), die übrigen 143,33 € sind Tilgung. Ein Balkendiagramm zeigt dann alle 60 Raten. Die Restschuld sinkt jeden Monat, deshalb werden die Zinsen kleiner und die Tilgung größer. Die letzte Rate besteht aus 0,96 € Zinsen und 192,37 € Tilgung. Insgesamt zahlen Sie 1.599,68 € Zinsen.",
    seconds: 24,
  },
  tax: {
    file: "tax-de-de",
    title: "19 % Mehrwertsteuer aufschlagen und herausrechnen",
    description:
      "Um 19 % MwSt. auf 100 € netto aufzuschlagen, multiplizieren Sie mit 1,19. Die MwSt. beträgt 19 €, der Bruttopreis 119 €. Zum Herausrechnen teilen Sie 119 € durch 1,19 und erhalten wieder 100 €. Wer 19 % von 119 € abzieht, kommt auf 96,39 €. Das ist falsch, denn die 19 % gelten für den Nettopreis von 100 €. Beim ermäßigten Satz von 7 % nehmen Sie 1,07 statt 1,19.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-de-de",
    title: "Prozentuale Veränderung: Warum sich gleiches Plus und Minus nicht aufheben",
    description:
      "Von 80 € auf 100 € sind es 20 € mehr. Teilen Sie die 20 € durch den Startwert 80 € und multiplizieren Sie mit 100, das ergibt 25 %. Fällt der Preis danach um 25 %, landet er bei 75 € und nicht bei 80 €. Denn 25 % von 100 € sind 25 €, dazugekommen waren aber nur 20 €. Am Ende sind es 6,25 % weniger als am Start. Ein Plus von 25 % gleichen Sie mit einem Minus von 20 % aus.",
    seconds: 24,
  },
};

const FR: Clips = {
  loan: {
    file: "loan-fr-fr",
    title: "Comment une mensualité se répartit entre intérêts et capital",
    description:
      "Un prêt de 10 000 € à 6 % par an sur 5 ans coûte 193,33 € par mois. La première mensualité comprend 50,00 € d’intérêts (10 000 € × 6 % ÷ 12) et 143,33 € de capital. Un graphique en barres montre ensuite les 60 mensualités. Le capital restant dû baisse chaque mois, donc la part d’intérêts diminue et la part de capital augmente. La dernière mensualité comprend 0,96 € d’intérêts et 192,37 € de capital. Le total des intérêts est de 1 599,68 €.",
    seconds: 24,
  },
  tax: {
    file: "tax-fr-fr",
    title: "Comment ajouter et retirer 20 % de TVA",
    description:
      "Pour ajouter 20 % de TVA à 100 € HT, multipliez par 1,2. La TVA est de 20 € et le prix TTC de 120 €. Pour la retirer, divisez 120 € par 1,2 : vous retrouvez 100 €. Enlever 20 % de 120 € donne 96 €, ce qui est faux, car la TVA se calcule sur les 100 € HT. Pour les taux réduits, utilisez 1,1 à 10 %, 1,055 à 5,5 % et 1,021 à 2,1 %.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-fr-fr",
    title: "Variation en pourcentage : pourquoi une hausse et une baisse égales ne s’annulent pas",
    description:
      "Passer de 80 € à 100 €, c’est une hausse de 20 €. Divisez ces 20 € par la valeur de départ, 80 €, puis multipliez par 100 : vous obtenez 25 %. Si le prix baisse ensuite de 25 %, il tombe à 75 €, pas à 80 €. En effet, 25 % de 100 € font 25 €, alors que la hausse n’était que de 20 €. Le prix final est inférieur de 6,25 % au prix de départ. Pour annuler une hausse de 25 %, il faut une baisse de 20 %.",
    seconds: 24,
  },
};

const ES: Clips = {
  loan: {
    file: "loan-es-es",
    title: "Cómo se reparte la cuota de un préstamo entre intereses y capital",
    description:
      "Un préstamo de 10.000 € al 6 % anual a 5 años tiene una cuota de 193,33 € al mes. En la primera cuota, 50,00 € son intereses (10.000 € × 6 % ÷ 12) y los otros 143,33 € son capital. Después, un gráfico de barras recorre las 60 cuotas. El capital pendiente baja cada mes, así que los intereses disminuyen y el capital aumenta. La última cuota tiene 0,96 € de intereses y 192,37 € de capital. En total pagas 1.599,68 € de intereses.",
    seconds: 24,
  },
  tax: {
    file: "tax-es-es",
    title: "Cómo añadir y quitar el 21 % de IVA",
    description:
      "Para añadir el 21 % de IVA a una base imponible de 100 €, multiplica por 1,21. El IVA son 21 € y el total, 121 €. Para quitarlo, divide 121 € entre 1,21 y vuelves a los 100 €. Si restas el 21 % a 121 €, te salen 95,59 €. Es un error, porque el IVA se calcula sobre los 100 €. Con el IVA del 10 % usa 1,1, y con el del 4 % usa 1,04.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-es-es",
    title: "Variación porcentual: por qué una subida y una bajada iguales no se compensan",
    description:
      "Pasar de 80 € a 100 € es una subida de 20 €. Divide esos 20 € entre el valor inicial, 80 €, y multiplica por 100: sale un 25 %. Si después el precio baja un 25 %, se queda en 75 €, no en 80 €. El 25 % de 100 € son 25 €, y la subida fue de solo 20 €. Al final hay un 6,25 % menos que al inicio. Para anular una subida del 25 % hace falta una bajada del 20 %.",
    seconds: 24,
  },
};

const IT: Clips = {
  loan: {
    file: "loan-it-it",
    title: "Come si divide la rata di un prestito tra interessi e capitale",
    description:
      "Un prestito di 10.000 € al 7% annuo in 5 anni costa 198,01 € al mese. Nella prima rata 58,33 € sono interessi (10.000 € × 7% ÷ 12) e gli altri 139,68 € sono capitale. Un grafico a barre mostra poi tutte le 60 rate. Il debito residuo scende ogni mese, quindi gli interessi diminuiscono e il capitale aumenta. Nell’ultima rata ci sono 1,15 € di interessi e 196,86 € di capitale. In totale paghi 1.880,72 € di interessi.",
    seconds: 24,
  },
  tax: {
    file: "tax-it-it",
    title: "Come aggiungere e scorporare l’IVA al 22%",
    description:
      "Per aggiungere l’IVA al 22% a un imponibile di 100 €, moltiplica per 1,22. L’IVA è 22 € e il prezzo con IVA è 122 €. Per scorporarla, dividi 122 € per 1,22 e torni a 100 €. Se togli il 22% da 122 €, ottieni 95,16 €. È sbagliato, perché l’IVA si calcola sui 100 €. Con l’IVA al 10% usa 1,1, con quella al 5% usa 1,05 e con quella al 4% usa 1,04.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-it-it",
    title: "Variazione percentuale: perché un aumento e un calo uguali non si compensano",
    description:
      "Passare da 80 € a 100 € è un aumento di 20 €. Dividi 20 € per il valore iniziale, 80 €, e moltiplica per 100: ottieni il 25%. Se poi il prezzo scende del 25%, arriva a 75 €, non a 80 €. Il 25% di 100 € è infatti 25 €, mentre l’aumento era di soli 20 €. Alla fine il prezzo è più basso del 6,25% rispetto all’inizio. Per annullare un aumento del 25% serve un calo del 20%.",
    seconds: 24,
  },
};

const NL: Clips = {
  loan: {
    file: "loan-nl-nl",
    title: "Hoe je maandbedrag is verdeeld over rente en aflossing",
    description:
      "Een lening van € 10.000 tegen 7% rente per jaar kost bij een looptijd van 5 jaar € 198,01 per maand. In de eerste termijn zit € 58,33 rente (€ 10.000 × 7% ÷ 12). De overige € 139,68 is aflossing. Daarna toont een staafdiagram alle 60 termijnen. De restschuld daalt elke maand, dus de rente wordt lager en de aflossing hoger. De laatste termijn bestaat uit € 1,15 rente en € 196,86 aflossing. In totaal betaal je € 1.880,72 rente.",
    seconds: 24,
  },
  tax: {
    file: "tax-nl-nl",
    title: "21% btw optellen en eraf halen",
    description:
      "Om 21% btw bij € 100 op te tellen, vermenigvuldig je met 1,21. De btw is € 21 en de prijs inclusief btw is € 121. Om de btw eraf te halen, deel je € 121 door 1,21 en kom je weer op € 100. Trek je 21% van € 121 af, dan krijg je € 95,59. Dat klopt niet, want de btw is berekend over € 100. Voor het lage tarief van 9% gebruik je 1,09 in plaats van 1,21.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-nl-nl",
    title: "Procentuele verandering: waarom een even grote stijging en daling elkaar niet opheffen",
    description:
      "Van € 80 naar € 100 is een stijging van € 20. Deel die € 20 door de oude waarde, € 80, en vermenigvuldig met 100. Dat is 25%. Daalt de prijs daarna met 25%, dan kom je uit op € 75 en niet op € 80. 25% van € 100 is namelijk € 25, terwijl er maar € 20 bij was gekomen. Aan het eind is de prijs 6,25% lager dan aan het begin. Een stijging van 25% maak je ongedaan met een daling van 20%.",
    seconds: 24,
  },
};

const BR: Omit<Clips, "tax"> = {
  loan: {
    file: "loan-pt-br",
    title: "Como a parcela de um empréstimo se divide entre juros e amortização",
    description:
      "Um empréstimo de R$ 50.000 a 2% ao mês em 5 anos tem parcela de R$ 1.438,40. Na primeira parcela, R$ 1.000,00 são juros (R$ 50.000 × 2%) e os outros R$ 438,40 são amortização. Depois, um gráfico de barras percorre as 60 parcelas. O saldo devedor cai todo mês, então os juros diminuem e a amortização aumenta. A última parcela tem R$ 28,20 de juros e R$ 1.410,20 de amortização. No total, você paga R$ 36.303,90 de juros. Na calculadora, 2% ao mês corresponde a 24% ao ano.",
    seconds: 24,
  },
  percentage: {
    file: "percentage-change-pt-br",
    title: "Variação percentual: por que uma alta e uma queda iguais não se anulam",
    description:
      "Passar de R$ 80 para R$ 100 é uma alta de R$ 20. Divida esses R$ 20 pelo valor inicial, R$ 80, e multiplique por 100: o resultado é 25%. Se depois o preço cai 25%, ele vai para R$ 75, não para R$ 80. Isso porque 25% de R$ 100 são R$ 25, e a alta foi de apenas R$ 20. No fim, o preço fica 6,25% abaixo do inicial. Para anular uma alta de 25%, é preciso uma queda de 20%.",
    seconds: 24,
  },
};

const RU: Clips = {
  loan: {
    file: "loan-ru-ru",
    title: "Как платёж по кредиту делится на проценты и основной долг",
    description:
      "Кредит на 500 000 ₽ под 24 % годовых на 5 лет обходится в 14 383,98 ₽ в месяц. В первом платеже 10 000,00 ₽ — это проценты (500 000 ₽ × 24 % ÷ 12), а остальные 4 383,98 ₽ идут на основной долг. Затем столбчатая диаграмма показывает все 60 платежей. Остаток долга каждый месяц снижается, поэтому процентов становится меньше, а доля основного долга растёт. В последнем платеже 282,04 ₽ процентов и 14 101,94 ₽ основного долга. Всего процентов за 5 лет — 363 038,97 ₽.",
    seconds: 24,
  },
  tax: {
    file: "tax-ru-ru",
    title: "Как начислить и выделить НДС 22 %",
    description:
      "Чтобы начислить НДС 22 % на 1 000 ₽, умножьте на 1,22. НДС составит 220 ₽, а цена с НДС — 1 220 ₽. Чтобы выделить НДС, разделите 1 220 ₽ на 1,22, и вы снова получите 1 000 ₽. Если вычесть 22 % из 1 220 ₽, получится 951,60 ₽. Это неверно, потому что НДС считается от 1 000 ₽. Для ставки 10 % берите 1,1 вместо 1,22.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-ru-ru",
    title: "Изменение в процентах: почему одинаковые рост и снижение не компенсируют друг друга",
    description:
      "С 800 ₽ до 1 000 ₽ цена выросла на 200 ₽. Разделите 200 ₽ на исходное значение, 800 ₽, и умножьте на 100 — получится 25 %. Если затем цена снизится на 25 %, она составит 750 ₽, а не 800 ₽. Ведь 25 % от 1 000 ₽ — это 250 ₽, а прибавилось только 200 ₽. В итоге цена на 6,25 % ниже, чем в начале. Чтобы отменить рост на 25 %, нужно снижение на 20 %.",
    seconds: 24,
  },
};

const TR: Clips = {
  loan: {
    file: "loan-tr-tr",
    title: "Kredi taksiti faiz ve anapara arasında nasıl bölünür?",
    description:
      "Yıllık %42 faizle 3 yıl vadeli 100.000 ₺ kredinin aylık taksiti 4.928,42 ₺ olur. İlk taksitin 3.500,00 ₺ tutarındaki kısmı faizdir (100.000 ₺ × %42 ÷ 12), kalan 1.428,42 ₺ anaparadır. Ardından bir çubuk grafik 36 taksitin tamamını gösterir. Kalan borç her ay azalır, bu yüzden faiz düşer, anapara payı büyür. Son taksitte 166,66 ₺ faiz ve 4.761,76 ₺ anapara vardır. Toplam faiz 77.422,99 ₺ eder. Oran yalnızca örnektir; vergi ve masraflar dahil değildir.",
    seconds: 24,
  },
  tax: {
    file: "tax-tr-tr",
    title: "%20 KDV nasıl eklenir ve fiyattan nasıl ayrılır?",
    description:
      "KDV hariç 1.000 ₺ fiyata %20 KDV eklemek için 1,2 ile çarpın. KDV 200 ₺, KDV dahil fiyat 1.200 ₺ olur. KDV’yi ayırmak için 1.200 ₺ tutarını 1,2’ye bölün, yeniden 1.000 ₺ bulursunuz. 1.200 ₺ üzerinden %20 düşerseniz 960 ₺ çıkar. Bu yanlıştır, çünkü KDV 1.000 ₺ üzerinden hesaplanır. %10 KDV için 1,1; %1 KDV için 1,01 kullanın.",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-tr-tr",
    title: "Yüzde değişim: Aynı oranda artış ve düşüş neden birbirini götürmez?",
    description:
      "Fiyat 800 ₺ iken 1.000 ₺ olursa artış 200 ₺ eder. 200 ₺ farkı başlangıç değeri olan 800 ₺ tutarına bölüp 100 ile çarpın, sonuç %25 olur. Fiyat daha sonra %25 düşerse 800 ₺ değil 750 ₺ olur. Çünkü 1.000 ₺ için %25, 250 ₺ eder; oysa artış yalnızca 200 ₺ idi. Sonunda fiyat başlangıca göre %6,25 daha düşüktür. %25 artışı sıfırlamak için %20 düşüş gerekir.",
    seconds: 24,
  },
};

const JP: Clips = {
  loan: {
    file: "loan-ja-jp",
    title: "ローンの返済額に占める利息と元金の内訳",
    description:
      "1,000,000円を年6%、5年で借りると、毎月の返済額は19,333円です。1回目の返済では、5,000円が利息（1,000,000円 × 6% ÷ 12）、残りの14,333円が元金です。続いて、棒グラフで60回分の返済を順に示します。借入残高が毎月減るので、利息は減り、元金に充てられる分が増えます。最終回は利息が96円、元金が19,237円です。利息の合計は159,968円です。",
    seconds: 24,
  },
  tax: {
    file: "tax-ja-jp",
    title: "消費税10%の税込価格と税抜価格の計算方法",
    description:
      "1,000円に消費税10%を加えるには、1.1を掛けます。消費税は100円、税込価格は1,100円です。税抜価格に戻すには、1,100円を1.1で割ります。結果は1,000円です。1,100円から10%を引くと990円になりますが、これは誤りです。消費税は1,000円に対してかかるからです。軽減税率8%の場合は、1.1の代わりに1.08を使います。",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-ja-jp",
    title: "増減率：同じ割合で上がって下がっても元に戻らない理由",
    description:
      "800円から1,000円になると、200円の値上がりです。この200円を変化前の800円で割り、100を掛けると25%になります。その後25%値下がりすると、800円ではなく750円になります。1,000円の25%は250円ですが、値上がりした分は200円だけだからです。最終的な価格は最初より6.25%低くなります。25%の値上がりを元に戻すには、20%の値下がりが必要です。",
    seconds: 24,
  },
};

const CN: Clips = {
  loan: {
    file: "loan-zh-cn",
    title: "每月还款中利息和本金如何分配",
    description:
      "贷款50,000元，年利率6%，期限5年，按等额本息每月还款966.64元。第1期还款中，250.00元是利息（50,000元 × 6% ÷ 12），其余716.64元是本金。随后，柱状图依次展示全部60期还款。剩余本金逐月减少，所以利息越来越少，本金越来越多。最后一期包含4.81元利息和961.83元本金。利息合计7,998.40元。",
    seconds: 24,
  },
  tax: {
    file: "tax-zh-cn",
    title: "怎样加上和分离13%增值税",
    description:
      "不含税价100元，加上13%增值税时乘以1.13。增值税是13元，含税价是113元。要算回不含税价，用113元除以1.13，得到100元。如果从113元中减去13%，结果是98.31元。这是错的，因为增值税是按100元计算的。税率9%时用1.09，税率6%时用1.06。",
    seconds: 22,
  },
  percentage: {
    file: "percentage-change-zh-cn",
    title: "百分比变化：为什么涨跌幅度相同却不能抵消",
    description:
      "从80元涨到100元，涨了20元。用20元除以变化前的80元，再乘以100，得到25%。之后价格再跌25%，会变成75元，而不是80元。因为100元的25%是25元，而之前只涨了20元。最后的价格比原价低6.25%。涨了25%之后，只需下跌20%就能回到原价。",
    seconds: 24,
  },
};

/** Brazil has no single VAT, so its set has no tax clip. */
function byPath(clips: Omit<Clips, "tax"> & Partial<Clips>): Record<string, ExplainerVideo> {
  return {
    "/calculators/finance/loan": clips.loan,
    "/calculators/finance/mortgage": clips.loan,
    "/calculators/finance/auto-loan": clips.loan,
    "/charts/finance/amortisation-example": clips.loan,
    "/guides/what-is/what-is-amortisation": clips.loan,
    "/guides/how-to-calculate/how-to-calculate-loan-payment": clips.loan,
    "/guides/practical/how-to-read-an-amortisation-schedule": clips.loan,
    ...(clips.tax && { "/calculators/finance/vat": clips.tax }),
    "/tools/number-math/percentage": clips.percentage,
    "/calculators/business/growth-rate": clips.percentage,
    "/calculators/everyday/discount": clips.percentage,
    "/guides/how-to-calculate/how-to-calculate-percentage": clips.percentage,
  };
}

function withVatGuide(clips: Clips): Record<string, ExplainerVideo> {
  return { ...byPath(clips), "/guides/how-to-calculate/how-to-calculate-vat": clips.tax };
}

/** Made for these markets only. The US clip covers sales tax, so it stays off the VAT guide. */
const VIDEOS: Partial<Record<LocaleCode, Record<string, ExplainerVideo>>> = {
  "en-US": byPath(US),
  "en-GB": withVatGuide(GB),
  "de-DE": withVatGuide(DE),
  "fr-FR": withVatGuide(FR),
  "es-ES": withVatGuide(ES),
  "it-IT": withVatGuide(IT),
  "nl-NL": withVatGuide(NL),
  "pt-BR": byPath(BR),
  "ru-RU": withVatGuide(RU),
  "tr-TR": withVatGuide(TR),
  "ja-JP": withVatGuide(JP),
  "zh-CN": withVatGuide(CN),
};

/** `path` may include the locale prefix, e.g. `/en-us/calculators/finance/loan`. */
export function explainerVideo(locale: LocaleCode, path: string): ExplainerVideo | undefined {
  const prefix = `/${LOCALES[locale].path}`;
  return VIDEOS[locale]?.[path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path];
}