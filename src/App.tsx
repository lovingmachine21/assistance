import { useState } from "react";
import { students } from "./Students"

declare const window: any;

export default function App() {
  // var url = "https://docs.google.com/forms/d/e/1FAIpQLSf3Zy0Yb2Hkeud-DoJxGgAMZq5mZBzohp7azCs5MOHUrOAx0w/formResponse?usp=pp_url&entry.495484938=Juliette&entry.956022009=Paul&entry.956022009=Anna&entry.956022009=Elizabeth"
var [submitted, setSubmitted] = useState(false)
  var url = ""
  let submission_name: string = ""
  let process = (student: [string, boolean]) => {
    students.map((x) => {
      if (x != student)
        return;

      x[1] = !x[1]
    })
  }

  let submit = () => {
    url = url + `&entry.495484938=${submission_name}`
    students.map((student) => {
      if (!student[1])
        return;

      url = url + `&entry.956022009=${student[0]}`
    })

    console.log(`Submitting URL: ${url}`)

    window.AppInventor.setWebViewString(encodeURI(url));
    setSubmitted(true)
  }

  if (submitted)
    return <div className="flex flex-col h-screen justify-center gap-2 items-center">
      <h1 className="text-lg text-center text-white">Your information has been submitted!</h1>
    <button className="bg-white w-23 text-black" onClick={() => window.location.reload()}>Go back</button>
    </div>

  return <>
    <div className="mb-5 mt-5 mx-2">
      <h3 className="text-white text-lg">What's your name?</h3>
      <div>
        <input className="text-white outline-0 w-full" onChange={(x) => submission_name = x.target.value} placeholder="Type your name here.." type="text"></input>
        <div className="h-0.5 w-full bg-white"></div>
      </div>
    </div>

    <h3 className="mx-2 text-lg text-white">Students</h3>
    <div className="flex flex-col gap-1 m-2">
      {students.map((student: [string, boolean] | any) => <div className="flex gap-1">
        <input type="radio" onInput={() => process(student)}/>
        <span>{student}</span>
      </div>)}
    </div>

    <div className="flex gap-5 w-screen justify-center">
      <button className="bg-white w-23 text-black" onClick={() => submit()}>Submit</button>
      <button className="bg-red-500 w-23 text-white" onClick={() => window.location.reload()}>Reset</button>
    </div>
  </>
}