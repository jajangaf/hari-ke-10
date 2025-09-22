
import Welcome from "./component/welcome";
import Header from "./component/header";
import ProfileCard from "./component/ProfileCard";
import Counter from "./component/Counter";
import { useState } from "react";
function App() {
  const [count,setCount] = useState(0);
  return  (
    <>
    <Header/>
    <main>
    <h1>hello world</h1>
    <Counter value={count} setValue={setCount}/>
    {Array.from({length:count}).map((_,i)=>(
      <ProfileCard key={i}/>
    ))}
    {/* <Counter/>
    <ProfileCard/> */}
    <Welcome/>
    </main>
    </>
  )
}

export default App;