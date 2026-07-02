import './Offer.css'
export function Offer() {

    function tiketDiscount(){
        let priceTiket = Number(prompt("Enter price of tiket: "));
        let valueDisc = Number(prompt("Enter value of discount: "));
        let valueOfDiscount = (priceTiket * valueDisc) / 100;
        let finalPrice = priceTiket - valueOfDiscount;
        console.log(finalPrice)
        console.log("Button clicked")
    }

    function  hotelDiscount(){
        let priceRoom = Number(prompt("Enter price of room: "));
        let valueDisc = Number(prompt("Enter value of discount: "));
        let valueOfDiscount = (priceRoom * valueDisc) /100;
        let finalPrice = priceRoom - valueOfDiscount;
        console.log(finalPrice)
    }



    return (
        <div className="explain">
            {/* <div className="parent"> */}
                <h2>Discount 10-30% Off</h2>
                <p>
                    Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum. Duis mollis, est non commodo luctus,
                    nisi erat porttitor ligula, eget lacinia odio sem nec elit.
                </p>
                <button onClick={tiketDiscount}>see tours</button>
            {/* </div> */}
        </div>

    )
}