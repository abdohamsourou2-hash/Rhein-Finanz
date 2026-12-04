export default function BankPartners() {
  const banks = [
    {
      name: 'Sparkasse',
      logo: '/assets/banks/sparkasse.svg',
      alt: 'Sparkasse Baufinanzierung Partner',
      heightClass: 'h-8 sm:h-9 max-w-[130px]',
    },
    {
      name: 'Volksbanken Raiffeisenbanken',
      logo: '/assets/banks/volksbank.svg',
      alt: 'Volksbanken Raiffeisenbanken Partner',
      heightClass: 'h-8 sm:h-9 max-w-[140px]',
    },
    {
      name: 'Commerzbank',
      logo: '/assets/banks/commerzbank.svg',
      alt: 'Commerzbank Baufinanzierung',
      heightClass: 'h-7 sm:h-8 max-w-[145px]',
    },
    {
      name: 'Deutsche Bank',
      logo: '/assets/banks/deutsche_bank.svg',
      alt: 'Deutsche Bank Baufinanzierung',
      heightClass: 'h-7 sm:h-8 max-w-[140px]',
    },
    {
      name: 'ING',
      logo: '/assets/banks/ing.svg',
      alt: 'ING Baufinanzierung Partner',
      heightClass: 'h-7 sm:h-8 max-w-[110px]',
    },
    {
      name: 'Bausparkasse Schwäbisch Hall',
      logo: '/assets/banks/schwaebisch_hall.svg',
      alt: 'Bausparkasse Schwäbisch Hall',
      heightClass: 'h-7 sm:h-8 max-w-[150px]',
    },
    {
      name: 'Allianz',
      logo: '/assets/banks/allianz.svg',
      alt: 'Allianz Baufinanzierung',
      heightClass: 'h-7 sm:h-8 max-w-[125px]',
    },
    {
      name: 'KfW',
      logo: '/assets/banks/kfw.svg',
      alt: 'KfW Förderbank',
      heightClass: 'h-8 sm:h-9 max-w-[110px]',
    },
    {
      name: 'Santander',
      logo: '/assets/banks/santander.svg',
      alt: 'Santander Bank',
      heightClass: 'h-6 sm:h-7 max-w-[135px]',
    },
    {
      name: 'DSL Bank',
      logo: '/assets/banks/dsl_bank.svg',
      alt: 'DSL Bank Baufinanzierung',
      heightClass: 'h-8 sm:h-9 max-w-[130px]',
    },
    {
      name: 'Münchener Hypothekenbank',
      logo: '/assets/banks/muenchener_hyp.svg',
      alt: 'Münchener Hypothekenbank',
      heightClass: 'h-8 sm:h-9 max-w-[135px]',
    },
    {
      name: 'LBS',
      logo: '/assets/banks/lbs.svg',
      alt: 'LBS Landesbausparkasse',
      heightClass: 'h-8 sm:h-9 max-w-[120px]',
    },
  ];

  return (
    <section id="bankpartner" className="py-12 sm:py-16 bg-[#F8F9FA] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Bankenunabhängiger Vergleich
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] tracking-tight">
            Auswahl unserer über 400 Darlehensgeber
          </h2>
          <p className="text-base text-[#374151] leading-relaxed">
            Vom regionalen Institut bis zur überregionalen Bank vergleiche ich unabhängig passende Finanzierungspartner für Ihr Vorhaben.
          </p>
        </div>

        {/* Clean 12-Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {banks.map((bank, index) => (
            <div
              key={index}
              title={bank.name}
              className="bg-white rounded-xl h-20 sm:h-22 p-3 sm:p-4 border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-[#c4a323]/60 transition-all duration-200 flex items-center justify-center group"
            >
              <div className="flex items-center justify-center w-full h-full transition-transform duration-200 group-hover:scale-105">
                <img
                  src={bank.logo}
                  alt={bank.alt}
                  className={`w-auto object-contain ${bank.heightClass}`}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footnote >= 14px */}
        <div className="mt-6 text-center text-sm text-[#4A505C]">
          … und über 400 weitere regionale Sparkassen, Volksbanken, Geschäftsbanken, Bausparkassen und KfW-Förderprogramme.
        </div>

      </div>
    </section>
  );
}
