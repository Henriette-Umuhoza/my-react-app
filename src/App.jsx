import ListGroup from "./components/ListGroup";

function App() {
  const items = ["NEW YORK", "KIGALI", "PARIS"];

  return (
    <>
      <h1>List</h1>
      <ul class="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
export default App;
