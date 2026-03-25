import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Polyfill window.storage for local persistence (no claude.ai storage needed)
window.storage = {
  _data: JSON.parse(localStorage.getItem('nutritrack_store') || '{}'),
  _save() { localStorage.setItem('nutritrack_store', JSON.stringify(this._data)); },
  async get(key) {
    const value = this._data[key];
    if (value === undefined) throw new Error('Key not found');
    return { key, value };
  },
  async set(key, value) {
    this._data[key] = value;
    this._save();
    return { key, value };
  },
  async delete(key) {
    delete this._data[key];
    this._save();
    return { key, deleted: true };
  },
  async list(prefix = '') {
    const keys = Object.keys(this._data).filter(k => k.startsWith(prefix));
    return { keys };
  }
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
