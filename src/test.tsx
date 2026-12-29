import React from "react"
const Test: React.FC<{ drinks: string[] }> = (props) => {

    return (
        <>
            <h2>test component</h2>
            <p>some text for test component</p>
            <ul>
                {
                    props.drinks.map((drink, i) => {
                        return (
                            <li key={i}>
                                {drink}
                            </li>
                        )
                    })
                }
            </ul>
        </>
    )
}

export default Test