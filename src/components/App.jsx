import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";

import notes from "../notes";

function criandoNode(props) {
  return (
  <Note
    key={props.id}
    id={props.id}
    title={props.title}
    content={props.content}

  />
  )
}
function App() {
  return (
    <div>
      <Header/>

      {notes.map(criandoNode)}
   

      <Footer/>
    </div>
  );
}

export default App;
