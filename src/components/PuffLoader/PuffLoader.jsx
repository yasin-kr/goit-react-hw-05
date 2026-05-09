import PuffLoaderModule from 'react-spinners/PuffLoader.js';
import css from './PuffLoader.module.css';

const Spinner = PuffLoaderModule.default ?? PuffLoaderModule;

const PuffLoader = () => {
  return (
    <div className={css.loader}>
      <Spinner color="#f4b84a" size={56} />
    </div>
  );
};

export default PuffLoader;
