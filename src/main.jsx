import React from 'react'
import ReactDOM from 'react-dom/client'
import { findRoute } from './routes.jsx'
import './index.css'

const { Component } = findRoute(window.location.pathname)
const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <Component />
  </React.StrictMode>
)

// Built pages already contain their HTML, so React attaches to it.
// In `npm run dev` the root is empty, so React renders from zero.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
