import PropTypes from 'prop-types';
import { FaUser } from 'react-icons/fa';
import { FaPhoneAlt } from 'react-icons/fa';
import css from './Contact.module.css';

const Contact = ({ contact: { name, number }, onDelete }) => {
  return (
    <li className={css.cardItem}>
      <div className={css.contactData}>
        <div className={css.wrap}>
          <FaUser className={css.icon} />
          <p className={css.text}>{name}</p>
        </div>
        <div className={css.wrap}>
          <FaPhoneAlt className={css.icon} />
          <p className={css.text}>{number}</p>
        </div>
      </div>
      <button className={css.btn} type="button" onClick={onDelete}>
        Delete
      </button>
    </li>
  );
};

Contact.propTypes = {
  contact: PropTypes.shape({
    name: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default Contact;
