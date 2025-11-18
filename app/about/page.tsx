export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl font-bold mb-8">About Us</h1>

        <div className="space-y-6 text-lg">
          <p>
            Founded in 2024, TechVision Solutions is a leading innovator in digital productivity tools.
            Our mission is to empower individuals and teams to achieve more through intuitive,
            powerful applications that simplify complex workflows.
          </p>

          <h2 className="text-3xl font-semibold mt-8 mb-4">Our Story</h2>
          <p>
            What started as a small project in a garage in San Francisco has grown into a
            global company serving over 2 million users across 150 countries. Our founder,
            Sarah Chen, envisioned a world where technology seamlessly integrates into daily
            life without the usual friction and learning curve.
          </p>

          <h2 className="text-3xl font-semibold mt-8 mb-4">Our Values</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Innovation:</strong> We constantly push boundaries to create better solutions</li>
            <li><strong>Simplicity:</strong> Powerful doesn't have to mean complicated</li>
            <li><strong>User-Centric:</strong> Every decision we make starts with our users' needs</li>
            <li><strong>Integrity:</strong> We build trust through transparency and ethical practices</li>
          </ul>

          <h2 className="text-3xl font-semibold mt-8 mb-4">The Team</h2>
          <p>
            Our diverse team of 85 talented individuals spans engineering, design, marketing,
            and customer success. We're united by a passion for creating tools that make a
            real difference in people's lives.
          </p>

          <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <p className="text-sm italic">
              "Our goal isn't just to build software—it's to build experiences that
              empower people to do their best work." - Sarah Chen, Founder & CEO
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
