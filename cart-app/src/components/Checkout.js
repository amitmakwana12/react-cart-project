import React, { useRef } from 'react';
import './Checkout.css';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const Checkout = ({ products }) => {
  const orderSummaryRef = useRef();

  const calculateTotal = () => {
    return products.reduce((total, product) => total + product.price * product.quantity, 0).toFixed(2);
  };

  const handlePlaceOrderAndGeneratePdf = async () => {
    const input = orderSummaryRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save('order_summary.pdf');
    });
    alert('Order placed successfully! Your order summary PDF is being generated.');
  };

  return (
    <div className="checkout-container container">
      <h2>Checkout</h2>
      <div className="checkout-layout">
        <div className="checkout-form">
          <h3>Shipping Information</h3>
          <form>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input type="text" id="fullName" name="fullName" />
            </div>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input type="text" id="address" name="address" />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input type="text" id="city" name="city" />
            </div>
            <div className="form-group">
              <label htmlFor="state">State</label>
              <input type="text" id="state" name="state" />
            </div>
            <div className="form-group">
              <label htmlFor="zipCode">Zip Code</label>
              <input type="text" id="zipCode" name="zipCode" />
            </div>
          </form>
        </div>
        <div className="order-summary" ref={orderSummaryRef}>
          <h3>Your Order</h3>
          <div className="order-summary-items">
            {products.map(product => (
              <div key={product.id} className="order-item">
                <span>{product.name} (x{product.quantity})</span>
                <span>${(product.price * product.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="order-total">
            <h4>Order Total:</h4>
            <span>${calculateTotal()}</span>
          </div>
          <button className="place-order-btn" onClick={handlePlaceOrderAndGeneratePdf}>Place Order</button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
