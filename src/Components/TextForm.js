import React, {useState} from 'react'

export default function TextForm(props) {
    const [text, setText] = useState('');
    // setText("");//correct way to change the state

    const handleUpClick = ()=>{
        // console.log("Uppercase was clicked:" + text);
        let newText = text.toUpperCase();
         setText(newText);
         props.showAlert("converted to uppercase!", "success");
    }
    const handleLoClick = ()=>{
        let newText = text.toLowerCase();
         setText(newText);
         props.showAlert("converted to lowercase!", "success");

    }
     const handleClearClick = ()=>{
        let newText = '';
         setText(newText);
         props.showAlert("All the text has removed", "success");

    }
    const handleCopy = () => {
      var text = document.getElementById("myBox");
      text.select();
      navigator.clipboard.writeText(text.value);// to copy the text we write text in our 
      props.showAlert("Copied text successfully", "success");
}

    // const handlePaste = () => {
    //   const textArea = document.getElementById("myBox")
    //   const copiedText = navigator.clipboard.readText(); // to paste the copied value in the text box we use the .readtext
    //   textArea.value = copiedText;
    // }

    const handleExtraSpaces = () => { 
      let newText = text.split(/[ ]+/);
          setText(newText.join(" "))
    }
 
    const handleOnChange = (event)=>{
        // console.log("On change");
        setText(event.target.value);
    }
  return ( 
    <>
    <div className='container' style={{color: props.mode==='dark'?'white':'#092346'}}>
        <h1 >{props.heading}</h1>
        <div className="mb-3">
         <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'#092346'}} id="myBox" rows="8"></textarea>
        </div>
        <button className='btn btn-primary mx-2 my-1' onClick={handleUpClick}>Convert to Uppercase</button>
        <button className='btn btn-primary mx-2 my-1' onClick={handleLoClick}>Convert to Lowercase</button>
        <button className='btn btn-primary mx-2 my-1' onClick={handleClearClick}>Clear Text</button>
        <button className='btn btn-primary mx-2 my-1' onClick={handleCopy}>Copy Text</button>
        <button className='btn btn-primary mx-2 my-1' onClick={handleExtraSpaces}> Remove Extra Space</button>

    </div>
    <div className='container my-3' style={{color: props.mode==='dark'?'white':'#092346'}}>
         <h2>Your text Summary</h2>
         <p>{text.split(" ").filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
         <p>{0.008 * text.split(" ").length} Minutes read</p>
         <h2>Preview</h2>
         <p>{text.length>0?text:"Enter something in the text box to preview it here...!"}</p>
    </div>
    </>
  )
}