import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function TrustCheckpoint() {
  return (
    <section className="bg-gray-900 border-t border-gray-800 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Trusted. Licensed. Proven.
        </h2>
        <p className="text-gray-400 mt-3">
          Led by former law enforcement. Fully accredited by national agencies.
        </p>
        <div className="mt-8 mx-auto w-full max-w-3xl rounded-lg shadow-lg overflow-hidden">
          <Image
            src="/Napoleon.JPG"
            alt="D’Virthus Leadership and Credentials"
            width={1200}
            height={800}
            className="w-full object-cover"
          />
        </div>
        <p className="text-sm text-gray-500 mt-3">
          Official Company Leadership and Government Credentials
        </p>
        <Button asChild className="mt-6 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg text-base">
          <Link href="/contact">Request Security Consultation</Link>
        </Button>
      </div>
    </section>
  );
}
