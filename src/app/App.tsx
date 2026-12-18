import styles from './App.module.css'

function TopBar() {
  return(
      <header className={styles.topBar}>
        <b>Trame</b>
      </header>
  )
}

function ColLeft() {
  return (
      <section aria-labelledby="title-section-structure" className={styles.colLeft}>
          <h2 id="title-section-structure">Structure</h2>
      </section>
  )
}

function ColMiddle() {
  return (
      <section aria-labelledby="title-section-preview" className={styles.colMiddle}>
        <h2 id="title-section-preview">Aperçu</h2>
      </section>
  )
}

function ColRight() {
  return (
      <section aria-labelledby="title-section-properties" className={styles.colRight}>
        <h2 id="title-section-properties">Propriétés</h2>
      </section>
  )
}

function App() {
  return (
      <>
          <TopBar/>
          <main className={styles.columns}>
              <ColLeft/>
              <ColMiddle/>
              <ColRight/>
          </main>
      </>
  )
}

export default App
