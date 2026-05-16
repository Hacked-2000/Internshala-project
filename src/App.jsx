import InternshipSearch from './pages/InternshipSearch';
import { ToastContainer, useToast } from './utils/toast';
import './assets/common.css';

function App() {
  const { toasts, removeToast } = useToast();

  return (
    <>
      <header className="header">
        <div className="header-content">
          <a href="/" className="logo">Internshala</a>
        </div>
      </header>
      
      <main>
        <InternshipSearch />
      </main>
      
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}

export default App;
