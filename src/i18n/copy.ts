export type Lang = 'ar' | 'en'

const ar = {
  brand: 'غرزة',
  brandLatin: 'Ghorza',
  tagline: 'حكايـة بتبدأ بغُـرزة',
  taglineEn: 'A story that begins with a stitch',
  currency: 'ج.م',
  dir: 'rtl' as string,

  nav: {
    home: 'الرئيسية',
    shop: 'المنتجات',
    sizes: 'المقاسات',
    policies: 'السياسات',
    menu: 'القائمة',
    close: 'إغلاق',
    language: 'اللغة',
    theme: 'الوضع',
    cart: 'السلة',
    cartEmpty: 'السلة فاضية دلوقتي',
    cartNote: 'الطلب بيتم بالكلام معانا على إنستجرام أو تيك توك — السلة لسه بتتبني.',
    cartAction: 'كلّمنا على إنستجرام',
  },

  hero: {
    eyebrow: 'هاند ميد · كروشيه · متعمول على المقاس',
    caption: 'لمس القطع على الحمالة، وشد أي حاجة تفتحهالك.',
    railLabel: 'حمالة ملابس غرزة',
    scroll: 'انزل للمنتجات',
  },

  filters: {
    label: 'تصفية المنتجات',
    all: 'الكل',
    scarves: 'أوشحة',
    cardigans: 'كارديجان',
    home: 'للبيت',
    count: 'قطعة',
    empty: 'مفيش قطع في القسم ده دلوقتي.',
  },

  product: {
    oldPrice: 'قبل الخصم',
    view: 'شوف القطعة',
    madeToOrder: 'متعمولة على المقاس',
    oneOff: 'قطعة واحدة بس',
    details: 'التفاصيل',
    zoomHint: 'حرّك الماوس على الصورة تكبّر، واسحب تتحرك',
    thumbnails: 'صور القطعة',
    close: 'إغلاق',
    askAbout: 'اسأل عن القطعة',
    sizesNote: 'مش متأكد من المقاس؟',
    sizesLink: 'شوف جدول المقاسات',
  },

  tracking: {
    eyebrow: 'تتبّع الأوردر',
    title: 'إيه أخبار قطعتك؟',
    subtitle: 'اكتب كود الأوردر اللي وصلك وقت التأكيد، وهنقولك هو وصل لفين.',
    placeholder: 'GH-1001',
    button: 'تتبّع',
    searching: 'بندوّر…',
    notFound: 'مفيش أوردر بالكود ده. راجع الكود أو كلّمنا على إنستجرام.',
    empty: 'اكتب كود الأوردر الأول.',
    order: 'أوردر',
    items: 'القطعة',
    placedOn: 'اتعمل في',
    total: 'الإجمالي',
    steps: ['تم الطلب', 'تم التأكيد', 'تم الشحن', 'خارج للتوصيل', 'تم التوصيل'],
    done: 'تم',
    pending: 'مستني',
    demo: 'ده أوردر تجريبي للتجربة — كود GH-1001 أو GH-1002.',
  },

  sizeChart: {
    eyebrow: 'المقاسات',
    title: 'SIZE CHART',
    subtitle: 'جدول المقاسات بالسنتيمتر',
    columns: ['المقاس', 'الصدر', 'الكتف', 'الطول', 'الكم'],
    rows: [
      ['S', '82–88', '36–38', '52–56', '57–59'],
      ['M', '88–96', '38–40', '54–58', '58–60'],
      ['L', '96–104', '40–42', '56–60', '59–61'],
      ['XL', '104–114', '42–44', '58–62', '60–62'],
    ],
    unit: 'كل الأرقام بالسنتيمتر',
    footnote: 'كلّمنا نتأكد معاك من المقاس ♡',
    note: 'لو انت بين مقاسين، خد المقاس الأكبر — والقطع بتتعمل على المقاس اللي تأكده قبل الإنتاج.',
  },

  policies: {
    eyebrow: 'السياسات',
    order: {
      title: 'الطلب والدفع',
      items: [
        'كل منتجاتنا معمولة بإيد ومتعمولة حسب الطلب.',
        'مطلوب دفعة مقدمة 30% لتأكيد الأوردر، والباقي 70% بيتدفع بالاتفاق مع العميل.',
        'إلغاء الأوردر قبل ما الإنتاج يبدأ ممكن يكون قابل للاسترداد، بعد خصم التكاليف الفعلية اللي اتحملناها، ووفقًا للقانون المعمول بيه.',
        'بعد ما الإنتاج يبدأ، الأوردر مينفعش يتلغي لمجرد تغيير رأي، مع حفظ حقوق حماية المستهلك.',
      ],
    },
    shipping: {
      title: 'الشحن',
      items: [
        'تجهيز الأوردر بياخد حوالي 1–3 أسابيع، حسب المنتج والتصميم ومدى تعقيده.',
        'أول ما الأوردر يخلص، بيتسلّم لشركة الشحن.',
        'مصاريف الشحن بتتدفع منفصلة على العميل، وبتختلف حسب مكان التوصيل.',
        'مدة التوصيل بتعتمد على شركة الشحن والوجهة.',
        'في حالة أي تأخير مش متوقع، هنبلّغ العميل بالمدة المتوقعة المحدّثة.',
        'إلغاء الأوردر والاسترداد بيتم وفقًا لسياستنا وقوانين حماية المستهلك المعمول بيها.',
      ],
    },
    exchange: {
      title: 'الاستبدال والاسترداد',
      items: [
        'كل قطعة بتتعمل على المقاس والمقاسات اللي العميل أكّدها قبل ما الإنتاج يبدأ.',
        'راجع تفاصيل أوردرك — المقاس واللون والتصميم — كويس قبل التأكيد.',
        'الاستبدال أو الإرجاع بسبب تغيير رأي أو تفضيل مقاس أو لون مش مقبول في القطع المخصوصة، إلا لو القانون بيلزم بكده.',
        'لو الأوردر وصلك تالف أو فيه عيب أو مختلف عن اللي اتفقنا عليه، كلّمنا في أسرع وقت مع صور أو فيديو واضح.',
        'لو المشكلة من عندنا، هنشتغل معاك لحل مناسب — تصليح أو استبدال أو استرداد، حسب الحالة.',
        'كل الطلبات بتتعامل بعدل ووفقًا لقوانين حماية المستهلك المعمول بيها.',
      ],
    },
    note: 'لو عندك سؤال مش موجود هنا، كلّمنا على إنستجرام أو تيك توك.',
  },

  footer: {
    handmade: 'معمول بإيد وبحب',
    makeIt: 'اعمل قطعتك الخاصة',
    shop: 'المتجر',
    policies: 'السياسات',
    shopAll: 'كل المنتجات',
    sizes: 'جدول المقاسات',
    order: 'الطلب والدفع',
    shipping: 'الشحن',
    exchange: 'الاستبدال والاسترداد',
    follow: 'تابعنا',
    backToTop: 'لأول الصفحة',
    copyright: '© 2026 غرزة · Ghorza',
    handle: '@ghor_za6',
  },

  notFound: {
    eyebrow: 'الصفحة مش موجودة',
    messages: ['الغرزة دي فلتت', 'الصفحة مش هنا', 'جرّب تبدأ من الأول'],
    homeLabel: 'خدني للبيت',
    hint: 'اضغط على الشاشة تغيّر القناة',
  },

  common: {
    backHome: 'الرئيسية',
    soon: 'قريب',
    page: 'صفحة',
  },
}

const en: typeof ar = {
  brand: 'Ghorza',
  brandLatin: 'Ghorza',
  tagline: 'A story that begins with a stitch',
  taglineEn: 'حكايـة بتبدأ بغُـرزة',
  currency: 'EGP',
  dir: 'ltr' as string,

  nav: {
    home: 'Home',
    shop: 'Shop',
    sizes: 'Sizes',
    policies: 'Policies',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    theme: 'Theme',
    cart: 'Cart',
    cartEmpty: 'Your cart is empty',
    cartNote: 'Orders are placed by messaging us on Instagram or TikTok. The cart is still being built.',
    cartAction: 'Message us on Instagram',
  },

  hero: {
    eyebrow: 'Handmade · Crochet · Made to order',
    caption: 'Brush the rail, pull a piece forward to open it.',
    railLabel: 'The Ghorza clothing rail',
    scroll: 'Shop the pieces',
  },

  filters: {
    label: 'Filter products',
    all: 'All',
    scarves: 'Scarves',
    cardigans: 'Cardigans',
    home: 'Home',
    count: 'pieces',
    empty: 'No pieces in this category yet.',
  },

  product: {
    oldPrice: 'Was',
    view: 'View piece',
    madeToOrder: 'Made to order',
    oneOff: 'One of one',
    details: 'Details',
    zoomHint: 'Hover to magnify, drag to pan',
    thumbnails: 'Product images',
    close: 'Close',
    askAbout: 'Ask about this piece',
    sizesNote: 'Not sure about the size?',
    sizesLink: 'See the size chart',
  },

  tracking: {
    eyebrow: 'Order tracking',
    title: 'Where is your piece?',
    subtitle: 'Enter the order code you got with your confirmation and we will show you exactly where it is.',
    placeholder: 'GH-1001',
    button: 'Track',
    searching: 'Looking…',
    notFound: 'No order with that code. Check the code or message us on Instagram.',
    empty: 'Enter your order code first.',
    order: 'Order',
    items: 'Piece',
    placedOn: 'Placed',
    total: 'Total',
    steps: ['Order Placed', 'Order Confirmed', 'Order Shipped', 'Out for Delivery', 'Delivered'],
    done: 'Done',
    pending: 'Pending',
    demo: 'This is a demo order — try GH-1001 or GH-1002.',
  },

  sizeChart: {
    eyebrow: 'Sizes',
    title: 'SIZE CHART',
    subtitle: 'Measurements in centimetres',
    columns: ['Size', 'Bust', 'Shoulder', 'Length', 'Sleeve'],
    rows: [
      ['S', '82–88', '36–38', '52–56', '57–59'],
      ['M', '88–96', '38–40', '54–58', '58–60'],
      ['L', '96–104', '40–42', '56–60', '59–61'],
      ['XL', '104–114', '42–44', '58–62', '60–62'],
    ],
    unit: 'All measurements in centimetres',
    footnote: 'Contact us to make sure you get the perfect fit ♡',
    note: 'Between two sizes? Take the larger one — every piece is made to the measurements you confirm before production.',
  },

  policies: {
    eyebrow: 'Policies',
    order: {
      title: 'Order & Payment',
      items: [
        'Every piece is handmade and made to order.',
        'A 30% deposit confirms your order. The remaining 70% is paid in agreement with the customer.',
        'Cancelling before production starts may be refundable, after deducting the costs we have already incurred, and in line with applicable law.',
        'Once production has started, an order cannot be cancelled simply because you changed your mind, while consumer-protection rights are preserved.',
      ],
    },
    shipping: {
      title: 'Shipping',
      items: [
        'Preparing an order takes about 1–3 weeks, depending on the piece, the design and how complex it is.',
        'As soon as the order is finished it is handed to the shipping company.',
        'Shipping costs are paid separately by the customer and vary with the delivery location.',
        'Delivery time depends on the shipping company and the destination.',
        'If an unexpected delay happens, we will tell the customer the updated expected time.',
        'Cancellations and refunds follow our policy and the applicable consumer-protection laws.',
      ],
    },
    exchange: {
      title: 'Exchange & Refund',
      items: [
        'Every piece is made to the size and measurements the customer confirmed before production started.',
        'Check your order details — size, colour and design — carefully before you confirm.',
        'Exchanges or returns for a change of mind, or a different size or colour, are not accepted on made-to-order pieces, unless the law requires otherwise.',
        'If your order arrives damaged, faulty, or different from what we agreed, contact us as soon as possible with clear photos or a video.',
        'If the problem is on our side, we will work with you on a fair solution — a repair, a replacement or a refund, depending on the case.',
        'Every request is handled fairly and in line with applicable consumer-protection laws.',
      ],
    },
    note: 'Something not answered here? Message us on Instagram or TikTok.',
  },

  footer: {
    handmade: 'Handmade with love',
    makeIt: 'Make it yours',
    shop: 'Shop',
    policies: 'Policies',
    shopAll: 'All pieces',
    sizes: 'Size chart',
    order: 'Order & payment',
    shipping: 'Shipping',
    exchange: 'Exchange & refund',
    follow: 'Follow',
    backToTop: 'Back to top',
    copyright: '© 2026 Ghorza',
    handle: '@ghor_za6',
  },

  notFound: {
    eyebrow: 'PAGE NOT FOUND',
    messages: ['This stitch slipped', 'Nothing on this channel', 'Start again from home'],
    homeLabel: 'TAKE ME HOME',
    hint: 'Click the screen to change the channel',
  },

  common: {
    backHome: 'Home',
    soon: 'Soon',
    page: 'Page',
  },
}

export const copy = { ar, en }
export type Copy = typeof ar
