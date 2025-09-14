import { Card, CardContent } from "@/components/ui/card"

const quotes = [
  {
    arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ",
    english:
      "And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose.",
    reference: "Quran 65:3",
  },
  {
    arabic: "وَهُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ ۖ وَيَوْمَ يَقُولُ كُن فَيَكُونُ ۚ قَوْلُهُ الْحَقُّ",
    english:
      "And it is He who created the heavens and earth in truth. And the day He says, 'Be,' and it is, His word is the truth.",
    reference: "Quran 6:73",
  },
  {
    arabic: "وَلَيَنصُرَنَّ اللَّهُ مَن يَنصُرُهُ ۗ إِنَّ اللَّهَ لَقَوِيٌّ عَزِيزٌ",
    english: "And Allah will surely help those who help Him. Indeed, Allah is Powerful and Exalted in Might.",
    reference: "Quran 22:40",
  },
  {
    arabic: "اطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ",
    english: "Seek knowledge from the cradle to the grave.",
    reference: "Hadith",
  },
  {
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    english: "Allah does not burden a soul beyond that it can bear.",
    reference: "Quran 2:286",
  },
]

export function SuccessQuotes() {
  return (
    <section className="py-12 sm:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-balance leading-tight">
            Divine Wisdom for Success
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground text-pretty px-4 sm:px-0">
            Let these blessed words guide you on your journey to excellence and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {quotes.map((quote, index) => (
            <Card
              key={index}
              className="bg-gradient-to-br from-card to-muted/50 border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105 animate-pulse-glow"
            >
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="text-center mb-4 sm:mb-6">
                  <div className="text-xl sm:text-2xl mb-3 sm:mb-4 animate-float text-foreground">✨</div>
                  <div className="text-right mb-3 sm:mb-4 font-arabic text-base sm:text-lg leading-relaxed text-primary" dir="rtl">
                    {quote.arabic}
                  </div>
                </div>

                <div className="border-t border-primary/20 pt-3 sm:pt-4">
                  <p className="text-sm sm:text-base text-foreground italic mb-2 sm:mb-3 leading-relaxed text-pretty">"{quote.english}"</p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-semibold">— {quote.reference}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}