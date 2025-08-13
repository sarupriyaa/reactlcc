import React from 'react'
import { NepaliDateSelector } from "nepali-date-selector"

const CompC = (props) => {
  return (
    <div> 
   <h1>{props.data}</h1>
   {/* <NepaliDateSelector
                value={date}
                onChange={setDate}
                options={{ calenderLocale: "ne", valueLocale: "en" }}
                inputStyle={{
                    width: 220,
                    height: 48,
                    fontSize: 18,
                    textAlign: "center",
                }}
            /> */}
            <div style={{ marginTop: 16 }}>
                <div>
                    Selected Date (BS): <b>{date}</b>
                </div>
            </div>

    </div>
  )
}

export default CompC
