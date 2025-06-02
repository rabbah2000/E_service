import React from 'react';
import { Check, Users, Award, Heart } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="bg-gradient-to-l from-primary/10 to-secondary/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">من نحن</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            نحن منصة رائدة في تقديم الخدمات المنزلية والمهنية، نربط بين العملاء ومقدمي الخدمات بطريقة سهلة وموثوقة
          </p>
        </div>
      </section>
      
      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">قصتنا</h2>
              <p className="text-text-secondary mb-4">
                بدأت رحلتنا في عام 2023 برؤية واضحة: تبسيط عملية الحصول على خدمات منزلية ومهنية عالية الجودة. لاحظنا أن العديد من الأشخاص يواجهون صعوبة في العثور على مقدمي خدمات موثوقين، وفي المقابل، يجد المهنيون المتميزون صعوبة في الوصول إلى العملاء.
              </p>
              <p className="text-text-secondary mb-4">
                من هنا، قررنا إنشاء منصة تجمع بين الطرفين بطريقة سلسة وفعالة، مع التركيز على الجودة والشفافية والثقة. هدفنا هو توفير تجربة سلسة للعملاء ومقدمي الخدمات على حد سواء.
              </p>
              <p className="text-text-secondary">
                اليوم، نفخر بأننا أصبحنا الوجهة المفضلة للآلاف من العملاء الذين يبحثون عن خدمات موثوقة، وآلاف المهنيين الذين يقدمون خدماتهم عبر منصتنا.
              </p>
            </div>
            <div className="md:w-1/2 md:pr-8">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="فريق العمل"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">قيمنا</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              تقود هذه القيم عملنا وتشكل كل قرار نتخذه في رحلتنا
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Value 1 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">الجودة</h3>
              <p className="text-text-secondary">
                نسعى دائمًا لتقديم أعلى مستويات الجودة في كل خدمة نقدمها، ونختار بعناية مقدمي الخدمات الذين يشاركوننا هذا الالتزام.
              </p>
            </div>
            
            {/* Value 2 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">العميل أولاً</h3>
              <p className="text-text-secondary">
                نضع رضا العملاء في صميم كل ما نقوم به، ونسعى جاهدين لفهم احتياجاتهم وتقديم تجربة استثنائية تتجاوز توقعاتهم.
              </p>
            </div>
            
            {/* Value 3 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">الموثوقية</h3>
              <p className="text-text-secondary">
                نؤمن بأهمية الالتزام بالوعود وتقديم الخدمات في الوقت المحدد وبالجودة المتفق عليها، مما يعزز الثقة بيننا وبين عملائنا.
              </p>
            </div>
            
            {/* Value 4 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">الشغف</h3>
              <p className="text-text-secondary">
                نعمل بشغف وإخلاص لتحسين حياة الناس من خلال تقديم خدمات تسهل حياتهم اليومية وتوفر لهم الوقت والجهد.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team (Placeholder) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">فريقنا</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              نحن فريق متنوع من الخبراء المتحمسين لتقديم أفضل الخدمات لعملائنا
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Team Member 1 */}
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-1">عمران رباح</h3>
              <p className="text-primary font-medium mb-3">مهندس في هندسة البيانات</p>
              <p className="text-text-secondary mb-4">
                خبير في مجال تحليل البيانات وتطوير المنصات الرقمية
              </p>
            </div>
            
            {/* Team Member 2 */}
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-1">هيثم حفيظ</h3>
              <p className="text-primary font-medium mb-3">مهندس في هندسة البيانات</p>
              <p className="text-text-secondary mb-4">
                متخصص في تحليل البيانات وتطوير أنظمة الذكاء الاصطناعي
              </p>
            </div>
            
            {/* Team Member 3 */}
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-1">ياسين زوبيد</h3>
              <p className="text-primary font-medium mb-3">مهندس في هندسة البيانات</p>
              <p className="text-text-secondary mb-4">
                خبير في تطوير المنصات الرقمية وتحليل البيانات
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Statistics */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div>مقدمي خدمات</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div>عملاء راضين</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10000+</div>
              <div>خدمات منجزة</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div>مدن مغطاة</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">انضم إلينا اليوم</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-8">
            سواء كنت تبحث عن خدمة موثوقة أو كنت مهنيًا يرغب في الوصول إلى عملاء جدد، نحن هنا لمساعدتك
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/services" className="btn btn-primary">
              استكشف الخدمات
            </a>
            <a href="/contact" className="btn btn-secondary">
              تواصل معنا
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;