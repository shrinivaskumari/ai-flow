const explanations = {
  hinglish: {
    function: {
      text: 'Ye ek function hai jo ek specific task perform karta hai. Function ko hum baar baar call kar sakte hain bina code repeat kiye.',
      culturalNote: 'Function ek dabba hai jisme hum apna kaam rakhte hain - jab chahiye tab use kar lo!'
    },
    decision: {
      text: 'Ye ek decision point hai jahan program ko choose karna padta hai ki kaunsa path follow kare. Agar condition true hai to ek direction, false hai to dusri direction.',
      culturalNote: 'Jaise cricket match mein toss - heads ya tails, ek hi hoga!'
    },
    loop: {
      text: 'Ye ek loop hai jo same kaam ko baar baar repeat karta hai jab tak condition true rahti hai.',
      culturalNote: 'Jaise garba dance - ghumte raho jab tak music chalta rahe!'
    },
    process: {
      text: 'Ye ek simple process step hai jo koi calculation ya assignment perform karta hai.',
      culturalNote: 'Ek simple kaam - bas karo aur aage badho!'
    }
  },
  hindi: {
    function: {
      text: 'यह एक फंक्शन है जो एक विशिष्ट कार्य करता है। हम इसे बार-बार बुला सकते हैं।',
      culturalNote: 'फंक्शन एक डिब्बा है - जब चाहें इस्तेमाल करें!'
    },
    decision: {
      text: 'यह एक निर्णय बिंदु है जहां प्रोग्राम को चुनना पड़ता है कि कौन सा रास्ता अपनाना है।',
      culturalNote: 'जैसे क्रिकेट में टॉस - एक ही विकल्प चुनना होगा!'
    },
    loop: {
      text: 'यह एक लूप है जो एक ही काम को बार-बार दोहराता है।',
      culturalNote: 'जैसे गरबा नृत्य - घूमते रहो!'
    },
    process: {
      text: 'यह एक साधारण प्रक्रिया है जो गणना या असाइनमेंट करती है।',
      culturalNote: 'एक सरल काम - बस करो और आगे बढ़ो!'
    }
  },
  marathi: {
    function: {
      text: 'हे एक फंक्शन आहे जे एक विशिष्ट कार्य करते. आपण याला वारंवार कॉल करू शकतो.',
      culturalNote: 'फंक्शन म्हणजे एक डबा - जेव्हा हवे तेव्हा वापरा!'
    },
    decision: {
      text: 'हा एक निर्णय बिंदू आहे जिथे प्रोग्रामला निवडायचे असते की कोणता मार्ग अनुसरायचा.',
      culturalNote: 'जसे क्रिकेटमध्ये टॉस - एकच पर्याय निवडायचा!'
    },
    loop: {
      text: 'हा एक लूप आहे जो समान काम वारंवार करतो.',
      culturalNote: 'जसे गरबा नृत्य - फिरत राहा!'
    },
    process: {
      text: 'ही एक साधी प्रक्रिया आहे जी गणना किंवा असाइनमेंट करते.',
      culturalNote: 'एक साधे काम - फक्त करा आणि पुढे जा!'
    }
  },
  english: {
    function: {
      text: 'This is a function that performs a specific task. We can call it multiple times without repeating code.',
      culturalNote: 'Think of it as a reusable recipe!'
    },
    decision: {
      text: 'This is a decision point where the program chooses which path to follow based on a condition.',
      culturalNote: 'Like choosing between two roads!'
    },
    loop: {
      text: 'This is a loop that repeats the same task until a condition is met.',
      culturalNote: 'Keep going until you reach the goal!'
    },
    process: {
      text: 'This is a simple process step that performs a calculation or assignment.',
      culturalNote: 'A straightforward action!'
    }
  }
}

export function getExplanation(element, language) {
  const langExplanations = explanations[language] || explanations.hinglish
  const typeExplanation = langExplanations[element.type] || langExplanations.process

  return {
    text: typeExplanation.text,
    culturalNote: typeExplanation.culturalNote
  }
}
