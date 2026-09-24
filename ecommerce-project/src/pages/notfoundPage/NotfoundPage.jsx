import { Header } from '../../components/Header.jsx';
import errorImage from '../../assets/images/balloon.png'
import './NotfoundPage.css';

export function Notfound({ cart }) {
  return(
    <>
      <title>Not Found</title>
      <Header cart={cart} />

      <div className="not-found-container">
        <img className="error-image" src={errorImage}></img>
        <p className="not-found-txt">Page not found!</p>
      </div>
    </>
  )
};