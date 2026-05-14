import { useState } from 'react';

const initialData = {
  author: '',
  title: '',
  description: '',
  stato: "private",
};

const API_URL = '';

function App() {
  const [formData, setFormData] = useState(initialData);

  const changeHandler = (event) => {
    const target = event.target;
    const {name, type, value, checked} = target;

    const valueToUpdate = type === 'checkbox' ? checked : value;

    const newFormData = {
      ...formData,
      [name]: valueToUpdate,
    };

    setFormData(newFormData);
  };

  return (
    <>
      <form className='m-5'>
        {/* Input text (author/title/description) */}
        <div>
          <label htmlFor='author'>
            Autore:
          </label>
          <input
            className='form-control'
            type='text'
            id='author'
            name='author'
            value={formData.author}
            onChange={changeHandler}
            placeholder='Inserisci il tuo nome...'
          />
        </div>

        <div>
          <label htmlFor='titolo'>
            Titolo:
          </label>
          <input
            className='form-control'
            type='text'
            id='titolo'
            name='titolo'
            value={formData.title}
            onChange={changeHandler}
            placeholder='Inserisci il titolo del post...'
          />
        </div>

        <div>
          <label htmlFor='descrizione'>
            Articolo:
          </label>
          <textarea
            className='form-control'
            id='descrizione'
            name='descrizione'
            rows={4}
            value={formData.descrizione}
            onChange={changeHandler}
            placeholder='Inserisci il testo del tuo articolo...'
          />
        </div>

      {/* Input radio (private/pubblic) */}
        <div>
          <p>Stato:</p>
          <div>
            <input
              className='form-check-input'
              type='radio'
              id='pubblico'
              name='stato'
              value='Pubblico'
              checked={formData.stato === 'Pubblico'}
              onChange={changeHandler}
            />
            <label htmlFor='pubblico'>
              Pubblico
            </label>
          </div>
          <div>
            <input
              className='form-check-input'
              type='radio'
              id='privato'
              name='stato'
              value='Privato'
              checked={formData.stato === 'Privato'}
              onChange={changeHandler}
            />
            <label htmlFor='privato'>
              Privato
            </label>
          </div>
        </div>

        {/* Bottone di submit */}
        <button type='submit' className='btn btn-primary m-2'>
          Invia
        </button>
      </form>
    </>
  );
}
export default App;
