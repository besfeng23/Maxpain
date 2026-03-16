import Image from 'next/image';

const operations = [
  {
    title: "Tactical Fleet",
    desc: "Rapid response patrol vehicles and tactical transport.",
    image: "/fleet.png", // Image from public folder
    span: "col-span-1 md:col-span-2",
  },
  {
    title: "Command Center",
    desc: "24/7 CCTV and live dispatch monitoring.",
    image: "/command-center.png", // Image from public folder
    span: "col-span-1",
  },
  {
    title: "Elite Personnel",
    desc: "Military-trained, rigorously screened security officers.",
    image: "/guards.png", // Image from public folder
    span: "col-span-1 md:col-span-3",
  }
];

export default function OperationsGrid() {
  return (
    <section className="py-24 bg-background relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-text-main mb-12">
          Operational Readiness
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {operations.map((op, idx) => (
            <div 
              key={idx} 
              className={`relative group rounded-xl overflow-hidden border border-borderline bg-surface min-h-[300px] ${op.span}`}
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500">
                <Image 
                  src={op.image}
                  alt={op.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-xl font-bold text-text-main tracking-tight mb-2">
                  {op.title}
                </h3>
                <p className="text-text-muted text-sm font-light">
                  {op.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
