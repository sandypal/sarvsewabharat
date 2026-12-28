import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Founder's Message",
  description: "A message from Sunil Pal, Founder of Sarv Sewa Sashktikarn Sangthan.",
  path: "/founders-message/",
});

const initiatives = [
  { title: "Shiksha Sankalp – One Lakh Students, One Lakh Smiles", text: "आर्थिक रूप से कमजोर एवं प्रतिभाशाली विद्यार्थियों को शिक्षा के अवसर और सहयोग उपलब्ध कराने का हमारा संकल्प।" },
  { title: "Run For Sindhu Marathon", text: "युवाओं को स्वास्थ्य, फिटनेस, नशामुक्ति, राष्ट्रीय एकता और भारतीय संस्कृति से जोड़ने की पहल।" },
  { title: "Sansad Darshan Yatra", text: "विद्यार्थियों को लोकतंत्र, संविधान और देश की संसदीय व्यवस्था को करीब से समझने का अवसर देने का प्रयास।" },
  { title: "Operation Sindoor Cricket Cup", text: "खेलों के माध्यम से युवाओं में अनुशासन, टीम भावना, नेतृत्व और सकारात्मक प्रतिस्पर्धा को बढ़ावा देने की पहल।" },
  { title: "Sarv Sewa Life Savers", text: "जरूरत के समय जीवन बचाने और समाज में मानवीय सेवा की भावना को मजबूत करने का प्रयास।" },
  { title: "Social Work Internship", text: "युवाओं और विद्यार्थियों को वास्तविक सामाजिक समस्याओं से जोड़कर उन्हें Social Leadership और Community Service का अनुभव देने की पहल।" },
  { title: "Global Youth Parliament", text: "भारत और विश्व के युवाओं को एक मंच पर लाकर Youth Dialogue, Peace, Leadership और “Vasudhaiva Kutumbakam” की भावना को मजबूत करने का हमारा प्रयास।" },
];

export default function FoundersMessagePage() {
  return (
    <>
      <PageHero title="Founder's message" />
      <div lang="hi" className="mx-auto max-w-3xl space-y-6 px-5 py-12 text-xl leading-relaxed sm:px-6 lg:py-16">
        <p className="text-3xl font-bold leading-snug text-primary lg:text-4xl">
          “सेवा केवल एक कार्य नहीं, बल्कि समाज के प्रति हमारी जिम्मेदारी है।”
        </p>
        <p>
          मैं <strong>Sunil Pal</strong>, Founder, Sarv Sewa Sashktikarn Sangthan, का मानना है कि भारत का भविष्य हमारे युवाओं, विद्यार्थियों और समाज की नई पीढ़ी के हाथों में है। यदि हम उन्हें सही शिक्षा, अवसर, संस्कार, नेतृत्व और अपनी प्रतिभा को आगे बढ़ाने का मंच दें, तो हम एक सशक्त और विकसित भारत के निर्माण में महत्वपूर्ण योगदान दे सकते हैं।
        </p>
        <p>
          इसी सोच के साथ Sarv Sewa Sashktikarn Sangthan के माध्यम से हम अलग-अलग क्षेत्रों में ऐसे कार्यक्रम चला रहे हैं, जिनका उद्देश्य केवल आयोजन करना नहीं, बल्कि समाज में सकारात्मक बदलाव और युवाओं में जिम्मेदारी की भावना पैदा करना है।
        </p>
        <h2 className="pt-4 text-3xl font-bold">हमारी प्रमुख पहलें</h2>
        <dl className="divide-y divide-border border-y border-border">
          {initiatives.map((item) => (
            <div key={item.title} className="py-4">
              <dt className="font-bold text-primary">{item.title}</dt>
              <dd className="mt-1 leading-7">{item.text}</dd>
            </div>
          ))}
        </dl>
        <p>
          मेरा विश्वास है कि एक व्यक्ति की सेवा से एक परिवार बदल सकता है, एक परिवार से एक समाज और एक जागरूक समाज से एक मजबूत राष्ट्र का निर्माण हो सकता है।
        </p>
        <p>
          हमारा प्रयास है कि Sarv Sewa Sashktikarn Sangthan आने वाले समय में भारत के हर क्षेत्र तक पहुंचे और शिक्षा, युवा विकास, खेल, सामाजिक सेवा एवं राष्ट्र निर्माण के क्षेत्र में अधिक से अधिक लोगों को साथ जोड़े।
        </p>
        <div className="rounded-lg bg-secondary p-6 sm:p-8">
          <p>हमारा संकल्प स्पष्ट है:</p>
          <p lang="en" className="mt-1 text-2xl font-bold text-primary">Empowering Communities, Inspiring Youth, Building the Nation.</p>
        </div>
        <p>
          मैं उन सभी सहयोगियों, शिक्षकों, विद्यार्थियों, युवाओं, संस्थाओं और शुभचिंतकों का हृदय से आभार व्यक्त करता हूँ, जो इस यात्रा में हमारे साथ जुड़े हैं।
        </p>
        <p className="text-2xl font-bold leading-relaxed text-primary">
          सेवा से संस्कार,
          <br />
          संस्कार से शक्ति,
          <br />
          और शक्ति से राष्ट्र निर्माण।
        </p>
        <div lang="en" className="border-t border-border pt-6">
          <p className="text-2xl font-bold">Sunil Pal</p>
          <p className="text-lg">Founder, Sarv Sewa Sashktikarn Sangthan</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/volunteer">Volunteer</Link></Button>
            <Button asChild size="lg"><Link href="/donate">Donate</Link></Button>
          </div>
        </div>
      </div>
    </>
  );
}
