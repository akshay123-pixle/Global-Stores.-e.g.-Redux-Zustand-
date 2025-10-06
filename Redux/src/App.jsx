// Step 4: Use the display component

import DataDisplay from "./components/DataDisplay";
import PostForm from "./components/PostForm";

function App() {
  return (
    <>
      <h1 style={{ textAlign: 'center' }}>🛠️ Redux Toolkit Async Example</h1>
      <DataDisplay />
      <PostForm/>
    </>
  );
}

export default App;
