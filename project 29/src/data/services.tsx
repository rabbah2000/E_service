import React from 'react';
import { WrenchIcon, Zap, Laptop, Brush, Hammer, PaintBucket, Wrench, Shovel, Ruler } from 'lucide-react';

// Service Categories
export const serviceCategories = [
  {
    id: 'plumbing',
    name: 'السباكة',
    description: 'خدمات إصلاح وتركيب السباكة بجودة عالية',
    icon: <WrenchIcon size={32} />,
  },
  {
    id: 'electricity',
    name: 'الكهرباء',
    description: 'حلول للمشاكل الكهربائية وتركيب الأنظمة',
    icon: <Zap size={32} />,
  },
  {
    id: 'it',
    name: 'المعلوماتية',
    description: 'دعم تقني وإصلاح أجهزة الكمبيوتر والشبكات',
    icon: <Laptop size={32} />,
  },
  {
    id: 'cleaning',
    name: 'التنظيف',
    description: 'خدمات تنظيف المنازل والمكاتب بمعايير عالية',
    icon: <Brush size={32} />,
  },
];

// Available Services
export const services = [
  {
    id: 1,
    categoryId: 'plumbing',
    name: 'إصلاح تسريبات المياه',
    description: 'نقدم خدمة احترافية لإصلاح تسريبات المياه في المنازل والمباني التجارية، مع ضمان الجودة.',
    fullDescription: 'نقدم خدمة متكاملة لإصلاح تسريبات المياه في جميع أنحاء المنزل، بدءًا من تحديد مصدر التسرب باستخدام أحدث التقنيات، وصولاً إلى إصلاح المشكلة بطريقة احترافية تضمن عدم تكرارها. فريقنا من الفنيين المحترفين مدرب على التعامل مع جميع أنواع التسريبات، سواء كانت في الأنابيب الرئيسية، الحمامات، المطابخ، أو أنظمة الصرف الصحي. نستخدم قطع غيار عالية الجودة ونقدم ضمانًا على جميع خدماتنا.',
    price: 100,
    image: 'https://images.pexels.com/photos/5799397/pexels-photo-5799397.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/5799397/pexels-photo-5799397.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'urgent', name: 'خدمة عاجلة', price: 50 },
      { id: 'diagnosis', name: 'تشخيص فقط', price: 30 },
    ],
  },
  {
    id: 2,
    categoryId: 'plumbing',
    name: 'تركيب سخانات المياه',
    description: 'تركيب وصيانة سخانات المياه بمختلف الأنواع والأحجام، مع توفير قطع الغيار الأصلية.',
    fullDescription: 'نقدم خدمة شاملة لتركيب جميع أنواع سخانات المياه، سواء كانت كهربائية، غازية، أو تعمل بالطاقة الشمسية. خدماتنا تشمل تقديم المشورة حول أفضل نوع يناسب احتياجاتك، إزالة السخان القديم، تركيب السخان الجديد، وضمان توصيله بشكل صحيح وآمن. نقوم أيضًا بتوفير خدمة الصيانة الدورية والإصلاح لجميع أنواع السخانات، مع ضمان استخدام قطع غيار أصلية. هدفنا هو توفير مياه ساخنة آمنة وموثوقة لمنزلك.',
    price: 200,
    image: 'https://images.pexels.com/photos/6195133/pexels-photo-6195133.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/6195133/pexels-photo-6195133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'remove-old', name: 'إزالة السخان القديم', price: 50 },
      { id: 'warranty', name: 'ضمان إضافي لمدة سنة', price: 100 },
    ],
  },
  {
    id: 3,
    categoryId: 'electricity',
    name: 'تصليح الأعطال الكهربائية',
    description: 'حل مشاكل الكهرباء المنزلية مثل انقطاع التيار وإصلاح الدوائر الكهربائية.',
    fullDescription: 'نقدم خدمة متكاملة لتشخيص وإصلاح جميع أنواع الأعطال الكهربائية في المنازل والمباني التجارية. فريقنا المكون من فنيين مرخصين ومدربين يمكنه التعامل مع مشاكل انقطاع التيار، الماس الكهربائي، إصلاح الدوائر الكهربائية، استبدال الأسلاك التالفة، وتحديث لوحات الكهرباء. نحن نعمل وفقًا لأعلى معايير السلامة، ونستخدم معدات حديثة للكشف عن المشاكل بدقة وإصلاحها بكفاءة. نقدم ضمانًا على جميع الإصلاحات، ونحرص على شرح المشكلة والحلول بشكل واضح لعملائنا.',
    price: 150,
    image: 'https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'urgent', name: 'خدمة عاجلة', price: 75 },
      { id: 'inspection', name: 'فحص شامل للشبكة الكهربائية', price: 120 },
    ],
  },
  {
    id: 4,
    categoryId: 'electricity',
    name: 'تركيب الإضاءة',
    description: 'تركيب وتبديل أنظمة الإضاءة المنزلية، وتركيب أنظمة الإضاءة الذكية.',
    fullDescription: 'نقدم خدمة شاملة لتركيب وتحديث أنظمة الإضاءة في منزلك أو مكان عملك. سواء كنت ترغب في تركيب مصابيح جديدة، استبدال التركيبات القديمة، أو ترقية منزلك بأنظمة الإضاءة الذكية، فريقنا المتخصص مجهز للقيام بالعمل بكفاءة واحترافية. نحن نقدم استشارات مجانية حول أفضل خيارات الإضاءة التي تناسب احتياجاتك وميزانيتك، مع التركيز على الحلول الموفرة للطاقة. جميع التركيبات تتم وفقًا لمعايير السلامة الدولية، ونقدم ضمانًا على عملنا لضمان رضاك التام.',
    price: 120,
    image: 'https://images.pexels.com/photos/6195045/pexels-photo-6195045.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/6195045/pexels-photo-6195045.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'smart-lighting', name: 'تركيب نظام إضاءة ذكي', price: 200 },
      { id: 'outdoor', name: 'تركيب إضاءة خارجية', price: 180 },
    ],
  },
  {
    id: 5,
    categoryId: 'it',
    name: 'إصلاح الكمبيوتر',
    description: 'حل مشاكل الكمبيوتر وترقية الأجهزة وتثبيت البرامج وإزالة الفيروسات.',
    fullDescription: 'نقدم خدمة شاملة لإصلاح جميع أنواع أجهزة الكمبيوتر، سواء كانت أجهزة مكتبية أو محمولة. خبراؤنا التقنيون يمكنهم تشخيص وإصلاح مجموعة واسعة من المشاكل بما في ذلك بطء الأداء، مشاكل البرمجيات، إزالة الفيروسات والبرامج الضارة، استعادة البيانات المفقودة، وترقية مكونات الجهاز. نقدم أيضًا خدمات تثبيت وتكوين أنظمة التشغيل والبرامج، وإعداد شبكات الواي فاي المنزلية. نحن نضمن خصوصية بياناتك، ونعمل بسرعة لإعادة جهازك إلى حالته المثلى في أقرب وقت ممكن.',
    price: 180,
    image: 'https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'virus-removal', name: 'إزالة الفيروسات', price: 80 },
      { id: 'data-recovery', name: 'استعادة البيانات', price: 250 },
    ],
  },
  {
    id: 6,
    categoryId: 'it',
    name: 'تركيب شبكات الواي فاي',
    description: 'تصميم وتركيب شبكات الواي فاي المنزلية والتجارية مع ضمان التغطية الكاملة.',
    fullDescription: 'نقدم خدمات احترافية لتصميم وتركيب وتكوين شبكات الواي فاي المنزلية والتجارية. خبراؤنا سيقومون بتقييم احتياجاتك وتصميم شبكة تضمن تغطية قوية ومستقرة في جميع أنحاء منزلك أو مكتبك. نحن نستخدم أحدث أجهزة توجيه الشبكات وموسعات النطاق لضمان الأداء الأمثل، ونقدم حلولًا للقضاء على النقاط الميتة في التغطية. بالإضافة إلى التركيب، نقوم بتأمين شبكتك ضد الاختراقات، وإعداد خصائص متقدمة مثل الشبكات الضيفية والتحكم الأبوي. جميع خدماتنا تشمل تدريبًا مجانيًا حول كيفية استخدام وإدارة شبكتك الجديدة.',
    price: 250,
    image: 'https://images.pexels.com/photos/4218883/pexels-photo-4218883.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/4218883/pexels-photo-4218883.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'mesh-system', name: 'نظام شبكة Mesh', price: 300 },
      { id: 'security', name: 'تأمين الشبكة المتقدم', price: 150 },
    ],
  },
  {
    id: 7,
    categoryId: 'cleaning',
    name: 'تنظيف المنازل',
    description: 'خدمات تنظيف شاملة للمنازل، بما في ذلك الغرف والمطابخ والحمامات.',
    fullDescription: 'نقدم خدمة تنظيف منزلي شاملة ومخصصة لتلبية احتياجاتك الخاصة. فريقنا المدرب والموثوق به يستخدم منتجات تنظيف عالية الجودة وصديقة للبيئة لتنظيف منزلك بعناية. تشمل خدماتنا تنظيف جميع الغرف، المطابخ، الحمامات، النوافذ، والأرضيات. يمكننا أيضًا تقديم خدمات إضافية مثل تنظيف الأثاث المنجد، غسل السجاد، وتنظيف الفرن والثلاجة من الداخل. نحن نتفهم أن كل منزل فريد من نوعه، لذلك نقدم خطط مخصصة سواء كنت تحتاج إلى تنظيف منتظم أو تنظيف لمرة واحدة أو تنظيف عميق.',
    price: 300,
    image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'deep-cleaning', name: 'تنظيف عميق', price: 150 },
      { id: 'carpet-cleaning', name: 'تنظيف السجاد', price: 120 },
    ],
  },
  {
    id: 8,
    categoryId: 'cleaning',
    name: 'تنظيف النوافذ',
    description: 'خدمة تنظيف احترافية للنوافذ الداخلية والخارجية، بما في ذلك النوافذ العالية.',
    fullDescription: 'نقدم خدمة احترافية لتنظيف النوافذ للمنازل والمباني التجارية. فريقنا المدرب والمؤمن عليه يستخدم معدات متخصصة ومنتجات تنظيف عالية الجودة لضمان نوافذ نظيفة ولامعة بدون خطوط أو بقع. نحن نتعامل مع جميع أنواع النوافذ، بما في ذلك النوافذ الداخلية والخارجية، والنوافذ التي يصعب الوصول إليها، والواجهات الزجاجية. سلامة فريقنا وممتلكاتك هي أولويتنا القصوى، لذلك نستخدم معدات متخصصة مثل الرافعات ومنصات العمل للوصول إلى النوافذ العالية بأمان. سواء كنت تحتاج إلى تنظيف منتظم أو تنظيف موسمي، يمكننا تصميم خدمة تناسب احتياجاتك وميزانيتك.',
    price: 150,
    image: 'https://images.pexels.com/photos/3694871/pexels-photo-3694871.jpeg?auto=compress&cs=tinysrgb&w=600',
    banner: 'https://images.pexels.com/photos/3694871/pexels-photo-3694871.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    options: [
      { id: 'high-windows', name: 'تنظيف النوافذ العالية', price: 200 },
      { id: 'frames', name: 'تنظيف إطارات النوافذ', price: 50 },
    ],
  },
];

// Bookings
export const bookings = [
  {
    id: 1,
    serviceId: 1,
    serviceName: 'إصلاح تسريبات المياه',
    providerName: 'محمد أحمد',
    status: 'pending',
    date: '2025-06-20T10:00:00',
  },
  {
    id: 2,
    serviceId: 3,
    serviceName: 'تصليح الأعطال الكهربائية',
    providerName: 'أحمد علي',
    status: 'confirmed',
    date: '2025-06-22T14:30:00',
  },
  {
    id: 3,
    serviceId: 7,
    serviceName: 'تنظيف المنازل',
    providerName: 'شركة النظافة المثالية',
    status: 'in-progress',
    date: '2025-06-18T09:00:00',
  },
  {
    id: 4,
    serviceId: 5,
    serviceName: 'إصلاح الكمبيوتر',
    providerName: 'علي محمود',
    status: 'completed',
    date: '2025-06-15T16:00:00',
  },
];

// User Profile
export const userProfile = {
  name: 'عبد الله محمد',
  phone: '+212 612345678',
  address: 'شارع الحسن الثاني، الرباط، المغرب',
  email: 'abdullah@example.com',
};