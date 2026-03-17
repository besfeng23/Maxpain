const clients = [
  "SM Prime Holdings", "PCSO", "Region 1 Medical Center", "Premium Real Estate Developers", "El Shaddai DWXI", "Amvel Business Park"
];

export function TrustBar() {
  const extendedClients = [...clients, ...clients];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <h2 className="text-center text-sm font-semibold text-text-muted tracking-widest uppercase mb-8">
          TRUSTED BY PREMIER PHILIPPINE INSTITUTIONS
        </h2>
        <div className="relative overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex animate-scroll">
            {extendedClients.map((client, index) => (
              <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center" style={{ minWidth: '250px' }}>
                <span className="text-2xl font-sans text-text-muted font-medium whitespace-nowrap">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default TrustBar;
