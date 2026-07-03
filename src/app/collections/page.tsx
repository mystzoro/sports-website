import fs from 'fs';
import path from 'path';
import ShoeWorldLanding from '../components/ShoeWorldLanding';
import CollectionsContent from '../components/CollectionsContent';

function getFrames() {
  const dirPath = path.join(process.cwd(), 'public', 'shoedump');
  if (!fs.existsSync(dirPath)) {
    console.warn('Directory not found:', dirPath);
    return [];
  }
  
  const files = fs.readdirSync(dirPath);
  
  const sortedFrames = files
    .filter(file => /\.(jpe?g|png|gif|webp)$/i.test(file))
    .sort((a, b) => {
      const matchA = a.match(/(\d+)/);
      const matchB = b.match(/(\d+)/);
      const numA = matchA ? parseInt(matchA[1], 10) : 0;
      const numB = matchB ? parseInt(matchB[1], 10) : 0;
      return numA - numB;
    })
    .map(file => `/shoedump/${file}`);
    
  return sortedFrames;
}

export default function Collections() {
  const frames = getFrames();
  
  return (
    <div className="bg-[#050505] min-h-screen text-white">
      {/* Featured 3D Experience Hero */}
      <section className="relative w-full">
        <ShoeWorldLanding initialFrames={frames} />
      </section>

      {/* Divider */}
      <div className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FF6B00]/30 to-transparent" />
        </div>
      </div>

      {/* Catalog Grid */}
      <section className="pt-8">
        <CollectionsContent />
      </section>
    </div>
  );
}
