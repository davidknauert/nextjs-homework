import Counter from '@/components/Counter';

export default function CountPage() {
  return (
    <main>
      <h1>Counters</h1>
      <div className="counters">
        <Counter label="Counter +1" step={1} bgColor="lightblue" />
        <Counter label="Counter +2" step={2} bgColor="lightgreen" />
      </div>
    </main>
  );
}
