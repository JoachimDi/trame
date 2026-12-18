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
      <section className={styles.colLeft}>
        Structure
      </section>
  )
}

function ColMiddle() {
  return (
      <section className={styles.colMiddle}>
        Aperçu
      </section>
  )
}

function ColRight() {
  return (
      <section className={styles.colRight}>
        Propriétés
      </section>
  )
}

function App() {
  return (
      <>
          <TopBar></TopBar>
          <main className={styles.columns}>
              <ColLeft></ColLeft>
              <ColMiddle></ColMiddle>
              <ColRight></ColRight>
          </main>
      </>
  )
}

export default App
