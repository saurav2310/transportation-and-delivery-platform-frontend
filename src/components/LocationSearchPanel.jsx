import React from 'react'

const LocationSearchPanel = (props) => {
    const location = [
        "742 Evergreen Terrace, Springfield, IL 62704, USA",
        "19 Cherry Blossom Lane, Oxford, OX2 6UJ, United Kingdom",
        "1203 Maple Ridge Avenue, Vancouver, BC V6E 2J1, Canada",
        "58 Rue des Lavandes, 75011 Paris, France"
    ];
    return (
        <div>

            {
                location.map(function (el, idx) {
                    return <div key={idx} onClick={() => {
                        props.setVehiclePanel(true)
                        props.setPanelOpen(false)
                    }} className="flex gap-4 active:border-2 border-gray-200 p-3 rounded-xl items-center justify-start my-2">
                        <h2 className="bg-[#eee] flex items-center justify-center rounded-4xl p-2  w-13" >
                            <i className="ri-map-pin-fill text-2xl"></i>
                        </h2>
                        <h4 className='ml-5'>
                            {el}
                        </h4>
                    </div>
                })
            }

        </div>
    )
}

export default LocationSearchPanel