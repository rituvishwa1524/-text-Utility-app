import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function TextFormFirst(props) {
  const [text, setText] = useState("");

  // 🔹 Text transformations
  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase!", "success");
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercase!", "success");
  };

  const handleClearClick = () => {
    setText("");
    props.showAlert("All the text has been removed", "success");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied text successfully", "success");
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra spaces removed", "success");
  };

  // 🔹 Handle input
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  // 🔹 Stats
  const words = text.split(/\s+/).filter((element) => element.length !== 0);
  const readingTime = (0.008 * words.length).toFixed(2);

  // 🔹 Frequent Words (Top 5)
  const getWordFrequency = () => {
    let freq = {};
    words.forEach((w) => {
      let word = w.toLowerCase();
      freq[word] = (freq[word] || 0) + 1;
    });
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([word, count]) => ({ word, count }));
  };

  const chartData = getWordFrequency();

  return (
    <>
      <div
        className="container-fluid px-3"
        style={{ color: props.mode === "dark" ? "white" : "#092346" }}
      >
        <h1 className="mb-3">{props.heading}</h1>

        {/* 🔹 Textarea */}
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === "dark" ? "#184275ff" : "white",
              color: props.mode === "dark" ? "white" : "#184275ff",
            }}
            id="myBox"
            rows="8"
            placeholder="Enter your text here..."
          ></textarea>
        </div>

        {/* 🔹 Responsive Button Section */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <button className="btn btn-primary" disabled={text.length===0} onClick={handleUpClick}>
            Uppercase
          </button>
          <button className="btn btn-primary" disabled={text.length===0} onClick={handleLoClick}>
            Lowercase
          </button>
          <button className="btn btn-primary" disabled={text.length===0} onClick={handleClearClick}>
            Clear
          </button>
          <button className="btn btn-primary" disabled={text.length===0} onClick={handleCopy}>
            Copy
          </button>
          <button className="btn btn-primary" disabled={text.length===0} onClick={handleExtraSpaces}>
            Remove Extra Spaces
          </button>
        </div>
      </div>

      {/* 🔹 Dashboard Section */}
      <div
        className="container-fluid my-3 px-3"
        style={{ color: props.mode === "dark" ? "white" : "#092346" }}
      >
        <h2>📊 Text Analysis Dashboard</h2>

        {/* Summary Cards */}
        <div className="row text-center my-3">
          <div className="col-md-4 mb-3 " >
            <div className="card shadow-sm p-3 rounded " 
            style={{
              backgroundColor: props.mode === "dark" ? "#184275ff" : "white",
              color: props.mode === "dark" ? "white" : "#184275ff" ,
              borderColor: props.mode === "dark" ? "white" : "" 

            }}>
              <h5>Word Count</h5>
              <p className="fs-4 fw-bold">{words.length}</p>
            </div>
          </div>
          <div className="col-md-4 mb-3" >
            <div className="card shadow-sm p-3 rounded" 
            style={{
              backgroundColor: props.mode === "dark" ? "#184275ff" : "white",
              color: props.mode === "dark" ? "white" : "#184275ff",
              borderColor: props.mode === "dark" ? "white" : "" 

            }}>
              <h5>Character Count</h5>
              <p className="fs-4 fw-bold">{text.length}</p>
            </div>
          </div>
          <div className="col-md-4 mb-3" >
            <div className="card shadow-sm p-3 rounded border-" 
            style={{
              backgroundColor: props.mode === "dark" ? "#184275ff" : "white",
              color: props.mode === "dark" ? "white" : "#184275ff" ,
              borderColor: props.mode === "dark" ? "white" : "" 

            }}>
              <h5>Reading Time</h5>
              <p className="fs-4 fw-bold">{readingTime} min</p>
            </div>
          </div>
        </div>

        {/* Frequent Words List */}
        {text.length > 0 && (
          <>
            <h3 className="mt-4">Top 5 Frequent Words</h3>
            <ul>
              {chartData.map((item, index) => (
                <li key={index}>
                  {item.word} → <strong>{item.count}</strong> times
                </li>
              ))}
            </ul>

            {/* Word Frequency Chart */}
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="word" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0d6efd" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* Preview */}
        <h2 className="mt-4">Preview</h2>
        <p>
          {text.length > 0
            ? text
            : "Nothing is here to preview...!"}
        </p>
      </div>
    </>
  );
}
