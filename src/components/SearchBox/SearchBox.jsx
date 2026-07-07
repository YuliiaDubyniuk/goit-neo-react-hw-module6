import PropTypes from 'prop-types';
import css from './SearchBox.module.css';

const SearchBox = ({ value, handleSearch }) => {
  return (
    <div className={css.searchWrap}>
      <label htmlFor="keyword">Find contacts by name</label>
      <input
        id="keyword"
        type="text"
        className={css.search}
        value={value}
        onChange={evt => handleSearch(evt.target.value)}
      />
    </div>
  );
};

SearchBox.propTypes = {
  value: PropTypes.string,
  handleSearch: PropTypes.func.isRequired,
};

export default SearchBox;
