// Copied word for word from LinkedIn and Fiverr. Do not edit the wording of a quote.

export const recommendations = [
  {
    name: 'Sayed Mahmud Raihan',
    relation: 'Managed Mahmudul directly at VoiceCradle · Dec 2026',
    quote: 'What I value most is that you can give him a problem rather than a task list. He asks the right questions about what the business actually needs, then works out a clean technical approach and delivers it.',
  },
  {
    name: 'Ashis Kumar Nath',
    relation: 'Worked on the same team · Aug 2025',
    quote: 'Hasan combines professionalism with a friendly, collaborative approach any team would be lucky to work with him.',
  },
  {
    name: 'Rifat Hossain',
    relation: 'Studied together · May 2023 · Shafin is Mahmudul\u2019s nickname',
    quote: "Shafin's ability to tackle complex problems and deliver efficient solutions sets him apart. His commitment to continuous learning and adaptability makes him an asset to any team.",
  },
];

export const fiverr = { rating: '5.0', count: 27, url: 'https://www.fiverr.com/mahmud_cse' };

type Review = { by: string; country: string; stars: number; text: string };
const r = (by: string, country: string, text: string, stars = 5): Review => ({ by, country, stars, text });

export const featuredReviews: Review[] = [
  r('ryantedder', 'Estonia', "Mahmud is everything you would like from someone you're working with. Not only an expert in his field with vast experience, but also incredibly polite and fluent in English. I'm looking forward to working with him for a very long time. Highly recommend him if you're looking for some actual quality work here."),
  r('jakeness2', 'United States', "this guy is the guy that knows everything about springboot, rest api's, and a full understanding of the java language. i recommend this man for small to large projects and will be using him in the future as well. very satisified."),
  r('nonatna', 'United States', 'Very satisfied with the work. Seller understood the assignment and communicated the entire process. Would recommend.'),
  r('Fiverr client', 'United Kingdom', 'He provided a great service with excellent communication again. Product came before delivery time which is a positive. Would definitely recommend.'),
  r('johnldudash', 'United States', 'Excellent! He delivered faster than promised and was very accomodating!'),
  r('Niclas', 'Switzerland', 'My favorite programmer! Would recommend'),
];

export const otherReviews: Review[] = [
  r('hassan_abidar', 'Morocco', 'Talented Developer , I highly recommend him'),
  r('El Mehdi Y', 'Morocco', 'I am happy with the service and the delivery, I recommended', 4),
  r('saad', 'India', 'Quick-witted developer with good expertise.'),
  r('nonatna', 'United States', 'Excellent work as always.'),
  r('redaroubaa', 'Morocco', 'he is the best'),
  r('nonatna', 'United States', 'Excellent work as always.'),
  r('nonatna', 'United States', 'Excellent and timely work as always.'),
  r('mshenga', 'United States', 'He was very quick and efficient in solving my problem!'),
  r('youngtaekim', 'South Korea', 'great working, fixing the bug.'),
  r('danielbrown21', 'Georgia', 'very good service!!'),
  r('youngtaekim', 'South Korea', 'Great work!'),
  r('Niclas', 'Switzerland', 'Good seller, fast response, very fast deliver'),
  r('khalidoujnine', 'Morocco', 'highly recommend, it was great working with him. good job man'),
  r('Fiverr client', 'United Kingdom', 'Excellent service as always, would definitely recommend!!'),
  r('tarnveernijjar', 'Australia', 'great as usual'),
  r('Fiverr client', 'United Kingdom', 'Seller provided a great service with excellent communication. Product came on time.'),
  r('tarnveernijjar', 'Australia', 'He has great amount of experience in Spring - thymleaf - Java Frameworks. As always would definitely comeback for more'),
  r('kevhack', 'Belgium', 'il est trop parfait'),
  r('Learning Next', 'India', 'He is smart guy with cool head. He has good knowledge of java and rest apis'),
  r('davidpersons', 'Netherlands', 'Flexible and motivated, I am happy with the work done!'),
  r('ryanhossain', 'United States', 'Did really great has a lot of knowledge and is patient'),
];
