import { Palette, Sparkles, Film, Monitor } from 'lucide-react';

export default function Skills() {
  const skills = [
    { icon: <Palette size={36} />, title: 'Art Direction', color: 'bg-blue-500' },
    { icon: <Sparkles size={36} />, title: 'Branding', color: 'bg-green-500' },
    { icon: <Film size={36} />, title: 'Motion Graphics', color: 'bg-yellow-500' },
    { icon: <Monitor size={36} />, title: 'Web Design', color: 'bg-red-500' },
  ];

  return (
    <section id="skills" className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
      <p className="text-6xl font-bold text-gray-500 text-center mb-6">03</p>

        {/* Title Section */}
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold text-black">Focus</h2>
          <p className="mt-4 text-gray-600 max-w-md mx-auto">
            My expertise spans across multiple disciplines, allowing me to create
            digital experiences that stand out.
          </p>
        </div>

        {/* Skills List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-6 border rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className={`${skill.color} p-4 rounded-xl text-white`}>
                {skill.icon}
              </div>
              <h3 className="text-2xl font-bold">{skill.title}</h3>
            </div>
          ))}
        </div>

        {/* Extra Info Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 border rounded-xl bg-gray-50">
            <p className="text-sm font-bold text-gray-400 uppercase mb-2">Tools</p>
            <p className="text-black">Figma, Photoshop, After Effects</p>
          </div>
          <div className="p-6 border rounded-xl bg-gray-50">
            <p className="text-sm font-bold text-gray-400 uppercase mb-2">Technologies</p>
            <p className="text-black">React, Next.js, TypeScript</p>
          </div>
          <div className="p-6 border rounded-xl bg-gray-50">
            <p className="text-sm font-bold text-gray-400 uppercase mb-2">Approach</p>
            <p className="text-black">User-Centered Design</p>
          </div>
          <div className="p-6 border rounded-xl bg-gray-50">
            <p className="text-sm font-bold text-gray-400 uppercase mb-2">Methodology</p>
            <p className="text-black">Agile & Iterative</p>
          </div>
        </div>
      </div>
    </section>
  );
}
