import "./Services.css"
import greece from '../assets/Greece.jpeg'
import italy from '../assets/Italy.jpeg'
import san from '../assets/San Francisco.jpeg'
import navagio from '../assets/Navagio, Greece.jpeg'
import aoNang from '../assets/Ao Nang, Thailand.jpeg'
import phiphi from '../assets/Phi Phi Islands, Thailand.jpeg'
export function Services() {
    let countryArr = [
        {
            img: greece,
            name: "Santorini, Greece"
        },
        {
            img: italy,
            name: "Vernazza, Italy"
        },
        {
            img: san,
            name: "San Francisco"
        },
        {
            img: navagio,
            name: "Navagio, Greece"
        },
        {
            img: aoNang,
            name: "Ao Nang, Thailand"
        },
        {
            img: phiphi,
            name: "Phi Phi Islands, Thailand"
        }
    ]

    function showCountry() {
        return countryArr.map((country, index) => {
            return( <div className="country" key={index}>
                <img src={country.img} alt={country.name} />
                <svg className="d-inline-block" xmlns="http://www.w3.org/2000/svg" width="48px" height="48px" viewBox="0 0 24 24">
                    <path d="M0 0h24v24H0z" fill="none" />
                    <g fill="currentColor">
                        <path fillOpacity="0" stroke="currentColor" strokeDasharray="42" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18c0 0 -5.14 -6 -5.14 -9.86c0 -2.84 2.3 -5.14 5.14 -5.14c2.84 0 5.14 2.3 5.14 5.14c0 3.86 -5.14 9.86 -5.14 9.86Z">
                            <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="42;0" />
                            <animate fill="freeze" attributeName="fill-opacity" begin="0.5s" dur="0.15s" to=".3" />
                        </path>
                        <circle cx="12" cy="8.143">
                            <animate fill="freeze" attributeName="r" begin="0.75s" dur="0.2s" to="2.5" />
                        </circle>
                        <path d="M12 18c0 0 0 0 0 0c0 0 0 0 0 0l0 0c0 0 0 0 0 0c0 0 0 0 0 0c0 0 0 0 0 0c0 0 0 0 0 0l0 0c0 0 0 0 0 0c0 0 0 0 0 0Z">
                            <animate fill="freeze" attributeName="d" begin="1.05s" dur="0.2s" to="M12 21c3.3 0 6 -1.1 6 -2.5c0 -0.7 -0.7 -1.3 -1.8 -1.8l0.6 -0.9c2 0.8 3.2 1.9 3.2 3.2c0 2.2 -3.6 4 -8 4c-4.4 0 -8 -1.8 -8 -4c0 -1.3 1.2 -2.4 3.1 -3.2l0.6 0.9c-1 0.5 -1.7 1.1 -1.7 1.8c0 1.4 2.7 2.5 6 2.5Z" />
                        </path>
                    </g>
                </svg>
                <p className="d-inline-block">{country.name}</p>
            </div>)
        })
    }


    return (
        <div className="countries">
            <h1>Start Your Journey</h1>
            <p>The most searched countries in March</p>
            <div className="description">

               {showCountry()}

            </div>
        </div>
    )
}