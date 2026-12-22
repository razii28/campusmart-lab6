type SectionProps = {
  title: string;
  children: React.ReactNode; // anything renderable: JSX, text, arrays, null
};
 
export function Section({ title, children }: SectionProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
<Section title="Latest listings">
  <p>Fresh from your classmates.</p>
</Section>