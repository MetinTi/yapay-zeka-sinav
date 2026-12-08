// Blanchard Türkiye (9 Aralık 2026) 10-question assessment selected from the existing pools.
// Generic V2 and Özak question banks remain untouched.
export const EXAM_VERSION = 'blanchard-ai-awareness-202612-v2';
export const DURATION_SECONDS = 10 * 60;

export const questions = [
  {
    "id": "web-006",
    "sourceId": "web-006",
    "topic": "Makine öğrenmesi türleri",
    "text": "Makine öğrenmesinin üç temel türü hangileridir?",
    "options": [
      "Denetimli, Denetimsiz ve Pekiştirmeli Öğrenme",
      "Hızlı, Orta ve Yavaş Öğrenme",
      "Yapay, Doğal ve Karma Öğrenme",
      "Tek katmanlı, Çok katmanlı ve Derin Öğrenme"
    ],
    "correct": 0,
    "explanation": "Makine öğrenmesinin üç temel türü Denetimli (Supervised), Denetimsiz (Unsupervised) ve Pekiştirmeli (Reinforcement) Öğrenmedir.",
    "outcome": "Denetimli, denetimsiz ve pekiştirmeli öğrenmeyi temel türler olarak tanır."
  },
  {
    "id": "v2-token",
    "sourceId": "v2-token",
    "topic": "Tokenizasyon",
    "text": "Bir LLM için \"token\" neyi ifade eder?",
    "options": [
      "Her zaman tam bir kelimeyi",
      "Kullanıcının kimlik doğrulama parolasını",
      "Modelin doğruluğunu ölçen puanı",
      "Metnin işlendiği kelime, kelime parçası veya işaret gibi birimleri"
    ],
    "correct": 3,
    "explanation": "Token her zaman tam bir kelime değildir. Kelime parçaları, boşluklar veya noktalama işaretleri de token olabilir.",
    "outcome": "Büyük dil modellerinde metnin token birimlerine bölünerek işlendiğini tanır."
  },
  {
    "id": "v2-embedding",
    "sourceId": "v2-embedding",
    "topic": "Embedding",
    "text": "Embedding, metinlerle çalışırken ne işe yarar?",
    "options": [
      "Metnin her kelimesini alfabetik sıraya koymaya",
      "Metni, benzerlik ilişkilerinde kullanılabilen sayısal bir vektörle temsil etmeye",
      "Bir belgenin kesinlikle doğru olduğunu kanıtlamaya",
      "Metni yalnızca başka bir dile çevirmeye"
    ],
    "correct": 1,
    "explanation": "Embedding sayısal bir anlam temsilidir. Benzer içerikleri bulmayı destekler; doğruluk belgesi değildir.",
    "outcome": "Embedding kavramını metinlerin anlamsal benzerlik temsiliyle ilişkilendirir."
  },
  {
    "id": "v2-rag",
    "sourceId": "v2-rag",
    "topic": "Vektör veritabanı ve RAG",
    "text": "Şirket belgeleriyle çalışan bir RAG sisteminde vektör veritabanının temel katkısı nedir?",
    "options": [
      "Soruya benzer içeriği bulup ilgili belge parçalarının modele sunulmasını kolaylaştırmak",
      "Modelin bütün cevaplarının doğru olmasını garanti etmek",
      "Tüm belgeleri her soruda yeniden eğitmek",
      "Belgelerin erişim yetkilerini gereksiz hale getirmek"
    ],
    "correct": 0,
    "explanation": "Vektör araması ilgili belge parçalarını bulmaya yardım eder. RAG bu içeriği yanıt bağlamına taşır; erişim ve doğrulama kontrolleri yine gerekir.",
    "outcome": "RAG mimarisinde vektör veritabanının ilgili kurum içeriğini getirme rolünü tanır."
  },
  {
    "id": "v2-hallucination",
    "sourceId": "v2-hallucination",
    "topic": "Doğrulama ve halüsinasyon",
    "text": "Yapay zeka, raporda kullanmak istediğin bir istatistiği kaynak bağlantısıyla verdi. Ne yapmalısın?",
    "options": [
      "Bağlantı bulunduğu için istatistiği doğru kabul etmek",
      "Aynı modele üç kez sorup çoğunluk yanıtını almak",
      "Kaynağı açıp sayıyı, tarihi ve iddiayla gerçekten uyuşup uyuşmadığını kontrol etmek",
      "İstatistiğin yanına \"AI\" yazıp kullanmak"
    ],
    "correct": 2,
    "explanation": "Modeller yanlış bilgi ve uydurma kaynak üretebilir. Bağlantının varlığı kadar kaynağın gerçekten ne söylediği de kontrol edilmelidir.",
    "outcome": "Halüsinasyon riskine karşı kaynak bağlantısını ve sayısal veriyi doğrulama alışkanlığını uygular."
  },
  {
    "id": "v2-privacy",
    "sourceId": "v2-privacy",
    "topic": "Veri gizliliği ve sorumluluk",
    "text": "Müşteri bilgileri içeren bir dosyayı yapay zekayla analiz edeceksin. İlk doğru adım hangisidir?",
    "options": [
      "Kurumun izin verdiği aracı ve veri politikasını kontrol edip yalnız gerekli, uygun biçimde arındırılmış veriyi kullanmak",
      "Dosyayı kişisel hesabındaki herhangi bir ücretsiz araca yüklemek",
      "Dosya adını değiştirmenin anonimleştirme için yeterli olduğunu düşünmek",
      "Özel bilgileri daha iyi sonuç almak için isteme eklemek"
    ],
    "correct": 0,
    "explanation": "Veri sınıflandırması, kurum politikası ve araç izinleri önce gelir. Gereksiz kişisel veya hassas veriler paylaşılmamalıdır.",
    "outcome": "Kurumsal veri gizliliği ve araç izinleri çerçevesinde güvenli veri hazırlığı yapar."
  },
  {
    "id": "v2-prompt",
    "sourceId": "v2-prompt",
    "topic": "Few-shot istem tekniği",
    "text": "İstem yazarken (prompt engineering) \"few-shot\" yaklaşımı neyi ifade eder?",
    "options": [
      "Modele beklenen üslubu ve çıktı biçimini göstermek için istemin içine bir veya birkaç örnek girdi-çıktı eklemeyi",
      "Aynı soruyu farklı yapay zeka modellerine aynı anda gönderip en kısa yanıtı seçmeyi",
      "Modelin yanıt süresini kısaltmak için istemi yalnızca birkaç kelimeyle sınırlamayı",
      "Modeli kurumun tüm geçmiş belgeleriyle sıfırdan yeniden eğitmeyi"
    ],
    "correct": 0,
    "explanation": "Few-shot yaklaşımı, modele istenen formatı ve üslubu somut göstermek için istemin içine bir veya birkaç örnek eklemektir; bu sayede çıktı tutarlılığı belirgin biçimde artar.",
    "outcome": "Few-shot istem tekniğini, modele örnek vererek çıktı biçimini yönlendirme yaklaşımı olarak tanır."
  },
  {
    "id": "v2-automation",
    "sourceId": "v2-automation",
    "topic": "n8n ve otomasyon",
    "text": "n8n akışında yapay zeka bir müşteri e-postasına yanıt hazırlıyor. İlk uygulama için en uygun akış hangisidir?",
    "options": [
      "Gelen her e-postayı koşulsuz otomatik yanıtlamak",
      "Hataları kaydetmeden yalnız başarılı örneği göstermek",
      "Taslak oluşturmak, gerekli kontrol/onayı almak, sonra göndermek ve sonucu kaydetmek",
      "Yanıtı onaylamak için aynı e-postayı sürekli modele döndürmek"
    ],
    "correct": 2,
    "explanation": "Tetikleyici, işlem, insan kontrolü/onayı ve çıktı yaklaşımı otomasyonu izlenebilir kılar. Dış dünyaya etkisi olan adımlarda onay kapısı kritiktir.",
    "outcome": "Otomasyon akışlarında taslak, insan onayı ve kayıt adımlarının sırasını uygular."
  },
  {
    "id": "web-040",
    "sourceId": "web-040",
    "topic": "Doğal dil işlemenin bileşenleri",
    "text": "Aşağıdaki seçeneklerden hangisi NLP'nin temel bileşenlerinden biri DEĞİLDİR?",
    "options": [
      "Dil anlama (NLU)",
      "Dil üretimi (NLG)",
      "Konuşma sentezi",
      "Görüntü işleme"
    ],
    "correct": 3,
    "explanation": "NLP'nin temel bileşenleri dil anlama (NLU), dil üretimi (NLG), konuşma tanıma ve konuşma sentezidir. Görüntü işleme bilgisayarla görü (Computer Vision) alanına girer.",
    "outcome": "Doğal dil işlemenin temel bileşenlerini bilgisayarla görü alanından ayırt eder."
  },
  {
    "id": "web-056",
    "sourceId": "web-056",
    "topic": "Denetimli öğrenme uygulaması",
    "text": "Bir bankanın kredi onayı sisteminde, başvuru sahibinin dolandırıcılık riski taşıyıp taşımadığını geçmiş müşteri verilerini baz alarak (geçmişte riskli/risksiz olarak etiketlenmiş verilerle) öğrenen bir algoritma kurulmak isteniyor. Bu senaryoda en uygun yapay zeka öğrenme yaklaşımı aşağıdakilerden hangisidir?",
    "options": [
      "Pekiştirmeli Öğrenme (Reinforcement Learning)",
      "Denetimsiz Öğrenme (Unsupervised Learning)",
      "Derin Pekiştirmeli Öğrenme (Deep Reinforcement Learning)",
      "Denetimli Öğrenme (Supervised Learning)"
    ],
    "correct": 3,
    "explanation": "Geçmişte \"riskli\" ve \"risksiz\" olarak etiketlenmiş verilerle tahmin modeli kurmak Denetimli Öğrenme (Supervised Learning) yaklaşımının doğrudan uygulamasıdır.",
    "outcome": "Etiketli geçmiş veriye dayalı risk tahmin senaryosunu denetimli öğrenmeyle eşleştirir."
  }
];

export function scoreAnswers(answers) {
  let correct = 0, wrong = 0, empty = 0;
  for (const question of questions) {
    const answer = answers[question.id];
    if (!Number.isInteger(answer) || answer < 0 || answer >= question.options.length) empty++;
    else if (answer === question.correct) correct++;
    else wrong++;
  }
  return {score: correct * 10, correct, wrong, empty};
}
