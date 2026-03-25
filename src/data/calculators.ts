export interface CalculatorField {
  id: string;
  label: string;
  type: 'number' | 'select' | 'text';
  placeholder?: string;
  defaultValue?: number | string;
  options?: { label: string; value: string | number }[];
  suffix?: string;
  prefix?: string;
}

export interface Calculator {
  id: string;
  title: string;
  description: string;
  category: 'creator' | 'finance' | 'business' | 'health' | 'utility';
  fields: CalculatorField[];
  calculate: (values: Record<string, any>) => Record<string, any>;
  formula: string;
  example: string;
  seoContent: string;
}

export const CALCULATORS: Calculator[] = [
  // CREATOR ECONOMY
  {
    id: 'youtube-income',
    title: 'YouTube Income Calculator',
    description: 'Estimate your potential YouTube earnings based on daily views and CPM.',
    category: 'creator',
    fields: [
      { id: 'views', label: 'Daily Views', type: 'number', defaultValue: 10000 },
      { id: 'cpm', label: 'Estimated CPM ($)', type: 'number', defaultValue: 2.50 },
    ],
    calculate: (values) => {
      const daily = (values.views / 1000) * values.cpm;
      return {
        'Estimated Daily Income': `$${daily.toFixed(2)}`,
        'Estimated Monthly Income': `$${(daily * 30.44).toFixed(2)}`,
        'Estimated Yearly Income': `$${(daily * 365).toFixed(2)}`,
      };
    },
    formula: 'Income = (Views / 1000) * CPM',
    example: '10,000 views/day at $5 CPM = $50/day.',
    seoContent: 'YouTube monetization is a key goal for many creators. Understanding your potential earnings helps in planning content strategy. Factors like niche, audience location, and video length significantly impact your CPM (Cost Per Mille). High-paying niches like finance or tech often see CPMs upwards of $10, while entertainment might be lower. This tool helps you project revenue based on your current or target traffic.',
  },
  {
    id: 'youtube-cpm',
    title: 'YouTube CPM Calculator',
    description: 'Calculate your Cost Per Mille (CPM) based on total earnings and views.',
    category: 'creator',
    fields: [
      { id: 'earnings', label: 'Total Earnings ($)', type: 'number', defaultValue: 100 },
      { id: 'views', label: 'Total Monetized Views', type: 'number', defaultValue: 40000 },
    ],
    calculate: (values) => ({
      'Calculated CPM': `$${((values.earnings / values.views) * 1000).toFixed(2)}`,
    }),
    formula: 'CPM = (Total Earnings / Total Views) * 1000',
    example: '$100 earnings from 40,000 views = $2.50 CPM.',
    seoContent: 'CPM stands for Cost Per Mille, where "mille" is Latin for thousand. It represents how much advertisers are paying for every 1,000 views on your videos. Knowing your CPM is vital for understanding the value of your audience to advertisers.',
  },
  {
    id: 'youtube-rpm',
    title: 'YouTube RPM Calculator',
    description: 'Calculate your Revenue Per Mille (RPM), which includes all revenue sources.',
    category: 'creator',
    fields: [
      { id: 'totalRevenue', label: 'Total Revenue (Ads + Memberships + etc) ($)', type: 'number', defaultValue: 150 },
      { id: 'totalViews', label: 'Total Views (Monetized & Non-Monetized)', type: 'number', defaultValue: 50000 },
    ],
    calculate: (values) => ({
      'Calculated RPM': `$${((values.totalRevenue / values.totalViews) * 1000).toFixed(2)}`,
    }),
    formula: 'RPM = (Total Revenue / Total Views) * 1000',
    example: '$150 total revenue from 50,000 views = $3.00 RPM.',
    seoContent: 'RPM is a more holistic metric than CPM because it accounts for your total earnings (including Super Chat, Channel Memberships, and YouTube Premium revenue) divided by your total views. It shows your actual take-home pay per 1,000 views.',
  },
  {
    id: 'instagram-engagement',
    title: 'Instagram Engagement Calculator',
    description: 'Measure your engagement rate based on likes, comments, and followers.',
    category: 'creator',
    fields: [
      { id: 'followers', label: 'Followers', type: 'number', defaultValue: 5000 },
      { id: 'likes', label: 'Average Likes', type: 'number', defaultValue: 200 },
      { id: 'comments', label: 'Average Comments', type: 'number', defaultValue: 15 },
    ],
    calculate: (values) => {
      const rate = ((values.likes + values.comments) / values.followers) * 100;
      return {
        'Engagement Rate': `${rate.toFixed(2)}%`,
        'Total Interactions': (values.likes + values.comments).toString(),
      };
    },
    formula: 'Engagement Rate = ((Likes + Comments) / Followers) * 100',
    example: '5,000 followers, 215 interactions = 4.3% engagement.',
    seoContent: 'Instagram engagement rate is a key metric for brands and influencers to measure audience interaction quality. A high engagement rate indicates a loyal and active following, which is often more valuable to brands than a large but passive follower count.',
  },
  {
    id: 'tiktok-earnings',
    title: 'TikTok Earnings Calculator',
    description: 'Estimate your TikTok earnings from the Creator Fund and sponsorships.',
    category: 'creator',
    fields: [
      { id: 'views', label: 'Monthly Views', type: 'number', defaultValue: 1000000 },
      { id: 'engagement', label: 'Engagement Rate (%)', type: 'number', defaultValue: 5 },
    ],
    calculate: (values) => {
      const fundEarnings = (values.views / 1000) * 0.03; // Rough estimate $0.02-$0.04
      return {
        'Estimated Creator Fund': `$${fundEarnings.toFixed(2)}`,
        'Estimated Sponsorship Min': `$${(values.views * 0.001).toFixed(2)}`,
        'Estimated Sponsorship Max': `$${(values.views * 0.005).toFixed(2)}`,
      };
    },
    formula: 'Fund = (Views / 1000) * 0.03; Sponsorships vary by niche.',
    example: '1M views might net $30 from the fund and $1,000+ in sponsorships.',
    seoContent: 'TikTok monetization primarily comes from the Creator Fund, Live Gifting, and Brand Partnerships. While the Creator Fund pay is relatively low, the viral potential of TikTok makes it a massive platform for brand deals.',
  },

  // FINANCE
  {
    id: 'emi-calculator',
    title: 'EMI Calculator',
    description: 'Calculate your Equated Monthly Installment for any loan.',
    category: 'finance',
    fields: [
      { id: 'principal', label: 'Loan Amount ($)', type: 'number', defaultValue: 50000 },
      { id: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 8.5 },
      { id: 'tenure', label: 'Loan Tenure (Years)', type: 'number', defaultValue: 5 },
    ],
    calculate: (values) => {
      const P = values.principal;
      const r = values.rate / 12 / 100;
      const n = values.tenure * 12;
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayable = emi * n;
      return {
        'Monthly EMI': `$${emi.toFixed(2)}`,
        'Total Interest': `$${(totalPayable - P).toFixed(2)}`,
        'Total Amount Payable': `$${totalPayable.toFixed(2)}`,
      };
    },
    formula: 'EMI = [P x R x (1+R)^N]/[(1+R)^N-1]',
    example: '$50,000 at 8.5% for 5 years = $1,025.83/month.',
    seoContent: 'An Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs are applied to both interest and principal each month so that over a specified number of years, the loan is paid off in full.',
  },
  {
    id: 'compound-interest',
    title: 'Compound Interest Calculator',
    description: 'Calculate how your investments grow over time with compound interest.',
    category: 'finance',
    fields: [
      { id: 'principal', label: 'Initial Investment ($)', type: 'number', defaultValue: 1000 },
      { id: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 7 },
      { id: 'years', label: 'Time Period (Years)', type: 'number', defaultValue: 10 },
      { 
        id: 'frequency', 
        label: 'Compounding Frequency', 
        type: 'select', 
        defaultValue: 12,
        options: [
          { label: 'Annually', value: 1 },
          { label: 'Semi-Annually', value: 2 },
          { label: 'Quarterly', value: 4 },
          { label: 'Monthly', value: 12 },
        ]
      },
    ],
    calculate: (values) => {
      const P = values.principal;
      const r = values.rate / 100;
      const t = values.years;
      const n = values.frequency;
      const amount = P * Math.pow(1 + r / n, n * t);
      return {
        'Total Future Value': `$${amount.toFixed(2)}`,
        'Total Interest Earned': `$${(amount - P).toFixed(2)}`,
      };
    },
    formula: 'A = P(1 + r/n)^(nt)',
    example: '$1,000 at 7% compounded monthly for 10 years grows to $2,009.66.',
    seoContent: 'Compound interest is the interest on a loan or deposit calculated based on both the initial principal and the accumulated interest from previous periods. It is often referred to as "interest on interest."',
  },
  {
    id: 'sip-calculator',
    title: 'SIP Calculator',
    description: 'Calculate the future value of your Systematic Investment Plan (SIP).',
    category: 'finance',
    fields: [
      { id: 'monthly', label: 'Monthly Investment ($)', type: 'number', defaultValue: 500 },
      { id: 'rate', label: 'Expected Return Rate (%)', type: 'number', defaultValue: 12 },
      { id: 'years', label: 'Time Period (Years)', type: 'number', defaultValue: 10 },
    ],
    calculate: (values) => {
      const P = values.monthly;
      const i = values.rate / 12 / 100;
      const n = values.years * 12;
      const futureValue = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      return {
        'Total Invested': `$${(P * n).toFixed(2)}`,
        'Estimated Returns': `$${(futureValue - (P * n)).toFixed(2)}`,
        'Total Value': `$${futureValue.toFixed(2)}`,
      };
    },
    formula: 'FV = P × ({[1 + i]^n – 1} / i) × (1 + i)',
    example: '$500/month at 12% for 10 years = $116,169.54.',
    seoContent: 'A Systematic Investment Plan (SIP) is a disciplined way of investing in mutual funds. It allows you to invest a fixed amount regularly, helping you benefit from rupee cost averaging and the power of compounding.',
  },

  // BUSINESS & MARKETING
  {
    id: 'roi-calculator',
    title: 'Marketing ROI Calculator',
    description: 'Calculate the Return on Investment for your marketing campaigns.',
    category: 'business',
    fields: [
      { id: 'revenue', label: 'Total Revenue Generated ($)', type: 'number', defaultValue: 5000 },
      { id: 'cost', label: 'Marketing Cost ($)', type: 'number', defaultValue: 1000 },
    ],
    calculate: (values) => {
      const roi = ((values.revenue - values.cost) / values.cost) * 100;
      return {
        'ROI (%)': `${roi.toFixed(2)}%`,
        'Net Profit': `$${(values.revenue - values.cost).toFixed(2)}`,
      };
    },
    formula: 'ROI = ((Revenue - Cost) / Cost) * 100',
    example: 'Spend $1,000, earn $5,000 = 400% ROI.',
    seoContent: 'Marketing ROI is a crucial metric for evaluating the effectiveness of your advertising spend. It helps businesses decide which channels are worth investing in and which ones need optimization.',
  },
  {
    id: 'cac-calculator',
    title: 'Customer Acquisition Cost (CAC) Calculator',
    description: 'Calculate how much it costs to acquire a single customer.',
    category: 'business',
    fields: [
      { id: 'totalSpend', label: 'Total Marketing/Sales Spend ($)', type: 'number', defaultValue: 5000 },
      { id: 'newCustomers', label: 'Number of New Customers', type: 'number', defaultValue: 100 },
    ],
    calculate: (values) => ({
      'CAC': `$${(values.totalSpend / values.newCustomers).toFixed(2)}`,
    }),
    formula: 'CAC = Total Spend / New Customers',
    example: '$5,000 spend for 100 customers = $50 CAC.',
    seoContent: 'CAC is the total cost of sales and marketing efforts that are needed to acquire a new customer. It is a critical metric for startups and established businesses alike to ensure long-term profitability.',
  },

  // HEALTH
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index (BMI) to understand your weight status.',
    category: 'health',
    fields: [
      { id: 'weight', label: 'Weight (kg)', type: 'number', defaultValue: 70 },
      { id: 'height', label: 'Height (cm)', type: 'number', defaultValue: 175 },
    ],
    calculate: (values) => {
      const h = values.height / 100;
      const bmi = values.weight / (h * h);
      let status = 'Normal';
      if (bmi < 18.5) status = 'Underweight';
      else if (bmi >= 25 && bmi < 30) status = 'Overweight';
      else if (bmi >= 30) status = 'Obese';
      return {
        'Your BMI': bmi.toFixed(1),
        'Status': status,
      };
    },
    formula: 'BMI = weight(kg) / height(m)²',
    example: '70kg and 175cm = 22.9 BMI (Normal).',
    seoContent: 'BMI is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults. While it does not measure body fat directly, it is a useful screening tool for health risks.',
  },
  {
    id: 'bmr-calculator',
    title: 'BMR Calculator',
    description: 'Calculate your Basal Metabolic Rate (BMR) - the calories you burn at rest.',
    category: 'health',
    fields: [
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [{label: 'Male', value: 'male'}, {label: 'Female', value: 'female'}] },
      { id: 'weight', label: 'Weight (kg)', type: 'number', defaultValue: 70 },
      { id: 'height', label: 'Height (cm)', type: 'number', defaultValue: 175 },
      { id: 'age', label: 'Age (Years)', type: 'number', defaultValue: 25 },
    ],
    calculate: (values) => {
      let bmr;
      if (values.gender === 'male') {
        bmr = 88.362 + (13.397 * values.weight) + (4.799 * values.height) - (5.677 * values.age);
      } else {
        bmr = 447.593 + (9.247 * values.weight) + (3.098 * values.height) - (4.330 * values.age);
      }
      return {
        'BMR (Calories/Day)': Math.round(bmr).toString(),
      };
    },
    formula: 'Mifflin-St Jeor Equation',
    example: 'A 25-year-old male, 70kg, 175cm has a BMR of ~1,724 calories.',
    seoContent: 'Your BMR is the number of calories your body needs to function while at rest. This includes breathing, blood circulation, and cell production. Knowing your BMR is the first step in creating a weight loss or muscle gain plan.',
  },

  // UTILITY
  {
    id: 'percentage-calculator',
    title: 'Percentage Calculator',
    description: 'Quickly calculate percentages, increases, and decreases.',
    category: 'utility',
    fields: [
      { id: 'val1', label: 'What is (%)', type: 'number', defaultValue: 10 },
      { id: 'val2', label: 'Of', type: 'number', defaultValue: 200 },
    ],
    calculate: (values) => ({
      'Result': ((values.val1 / 100) * values.val2).toFixed(2),
    }),
    formula: '(Percentage / 100) * Value',
    example: '10% of 200 = 20.',
    seoContent: 'Percentage calculations are used in almost every aspect of life, from calculating discounts while shopping to analyzing business growth rates. This tool makes it simple to find the exact number you need.',
  },
  {
    id: 'age-calculator',
    title: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days.',
    category: 'utility',
    fields: [
      { id: 'birthDate', label: 'Birth Date (YYYY-MM-DD)', type: 'text', defaultValue: '1995-01-01' },
    ],
    calculate: (values) => {
      const birth = new Date(values.birthDate);
      const now = new Date();
      let years = now.getFullYear() - birth.getFullYear();
      let months = now.getMonth() - birth.getMonth();
      if (months < 0 || (months === 0 && now.getDate() < birth.getDate())) {
        years--;
        months += 12;
      }
      return {
        'Age': `${years} Years, ${months} Months`,
      };
    },
    formula: 'Current Date - Birth Date',
    example: 'Born Jan 1, 1995 = ~29 years old in 2024.',
    seoContent: 'Ever wondered exactly how many days you have been alive? Our age calculator provides a precise breakdown of your age, making it perfect for birthdays or legal documentation requirements.',
  },
  {
    id: 'youtube-shorts-earnings',
    title: 'YouTube Shorts Earnings Calculator',
    description: 'Estimate your potential earnings from YouTube Shorts based on views.',
    category: 'creator',
    fields: [
      { id: 'views', label: 'Monthly Shorts Views', type: 'number', defaultValue: 1000000 },
    ],
    calculate: (values) => {
      const earnings = (values.views / 1000) * 0.05; // Average $0.04-$0.07
      return {
        'Estimated Monthly Earnings': `$${earnings.toFixed(2)}`,
        'Estimated Yearly Earnings': `$${(earnings * 12).toFixed(2)}`,
      };
    },
    formula: 'Shorts Revenue = (Views / 1000) * $0.05',
    example: '1,000,000 views = ~$50.00.',
    seoContent: 'YouTube Shorts monetization is part of the YouTube Partner Program. While the RPM is lower than long-form content, the high view counts can lead to significant revenue over time.',
  },
  {
    id: 'instagram-influencer-rate',
    title: 'Instagram Influencer Rate Calculator',
    description: 'Estimate how much you should charge for a sponsored Instagram post.',
    category: 'creator',
    fields: [
      { id: 'followers', label: 'Followers', type: 'number', defaultValue: 10000 },
      { id: 'engagement', label: 'Engagement Rate (%)', type: 'number', defaultValue: 3 },
    ],
    calculate: (values) => {
      const baseRate = values.followers * 0.01; // $10 per 1k followers
      const engagementMultiplier = values.engagement / 3;
      const rate = baseRate * engagementMultiplier;
      return {
        'Estimated Post Rate': `$${rate.toFixed(2)}`,
        'Suggested Range': `$${(rate * 0.8).toFixed(0)} - $${(rate * 1.2).toFixed(0)}`,
      };
    },
    formula: 'Rate = (Followers * 0.01) * (Engagement / 3)',
    example: '10,000 followers at 3% engagement = $100 per post.',
    seoContent: 'Pricing your content is one of the hardest parts of being an influencer. This tool provides a benchmark based on industry standards, accounting for both reach and engagement quality.',
  },
  {
    id: 'simple-interest',
    title: 'Simple Interest Calculator',
    description: 'Calculate the interest on a loan or investment using the simple interest formula.',
    category: 'finance',
    fields: [
      { id: 'principal', label: 'Principal Amount ($)', type: 'number', defaultValue: 1000 },
      { id: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 5 },
      { id: 'time', label: 'Time (Years)', type: 'number', defaultValue: 2 },
    ],
    calculate: (values) => {
      const interest = (values.principal * values.rate * values.time) / 100;
      return {
        'Interest Earned': `$${interest.toFixed(2)}`,
        'Total Amount': `$${(values.principal + interest).toFixed(2)}`,
      };
    },
    formula: 'I = P * R * T / 100',
    example: '$1,000 at 5% for 2 years = $100 interest.',
    seoContent: 'Simple interest is a quick and easy method of calculating the interest charge on a loan. It is determined by multiplying the daily interest rate by the principal by the number of days that elapse between payments.',
  },
  {
    id: 'conversion-rate',
    title: 'Conversion Rate Calculator',
    description: 'Calculate the conversion rate of your website or marketing campaign.',
    category: 'business',
    fields: [
      { id: 'conversions', label: 'Total Conversions', type: 'number', defaultValue: 50 },
      { id: 'visitors', label: 'Total Visitors', type: 'number', defaultValue: 1000 },
    ],
    calculate: (values) => ({
      'Conversion Rate': `${((values.conversions / values.visitors) * 100).toFixed(2)}%`,
    }),
    formula: '(Conversions / Visitors) * 100',
    example: '50 conversions from 1,000 visitors = 5% conversion rate.',
    seoContent: 'Conversion rate is the percentage of visitors to your website that complete a desired goal (a conversion) out of the total number of visitors. A high conversion rate is indicative of successful marketing and web design.',
  },
  {
    id: 'calorie-needs',
    title: 'Calorie Needs Calculator',
    description: 'Estimate how many calories you need daily to maintain, lose, or gain weight.',
    category: 'health',
    fields: [
      { id: 'bmr', label: 'Your BMR (from BMR Calculator)', type: 'number', defaultValue: 1700 },
      { 
        id: 'activity', 
        label: 'Activity Level', 
        type: 'select', 
        defaultValue: 1.2,
        options: [
          { label: 'Sedentary (Little/no exercise)', value: 1.2 },
          { label: 'Lightly Active (1-3 days/week)', value: 1.375 },
          { label: 'Moderately Active (3-5 days/week)', value: 1.55 },
          { label: 'Very Active (6-7 days/week)', value: 1.725 },
          { label: 'Extra Active (Physical job)', value: 1.9 },
        ]
      },
    ],
    calculate: (values) => {
      const tdee = values.bmr * values.activity;
      return {
        'Maintenance Calories': Math.round(tdee).toString(),
        'Weight Loss (-500 cal)': Math.round(tdee - 500).toString(),
        'Weight Gain (+500 cal)': Math.round(tdee + 500).toString(),
      };
    },
    formula: 'TDEE = BMR * Activity Factor',
    example: 'BMR of 1700 with moderate activity = ~2635 calories/day.',
    seoContent: 'Total Daily Energy Expenditure (TDEE) is an estimation of how many calories you burn per day when exercise is taken into account. It is calculated by first figuring out your Basal Metabolic Rate, then multiplying that value by an activity multiplier.',
  },
  {
    id: 'discount-calculator',
    title: 'Discount Calculator',
    description: 'Calculate the final price of an item after applying a discount.',
    category: 'utility',
    fields: [
      { id: 'price', label: 'Original Price ($)', type: 'number', defaultValue: 100 },
      { id: 'discount', label: 'Discount (%)', type: 'number', defaultValue: 20 },
    ],
    calculate: (values) => {
      const savings = (values.price * values.discount) / 100;
      return {
        'Final Price': `$${(values.price - savings).toFixed(2)}`,
        'You Save': `$${savings.toFixed(2)}`,
      };
    },
    formula: 'Final Price = Original Price - (Original Price * Discount / 100)',
    example: '$100 with 20% off = $80.',
    seoContent: 'Shopping sales can be confusing. Our discount calculator helps you find the final price quickly so you can make informed purchasing decisions.',
  }
];
