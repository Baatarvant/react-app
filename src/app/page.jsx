import style from './page.module.css'

export default function Home() {
  return (
    <div>
      <ProfileCard />
    </div>
  );
}

const ProfileCard = () => {
  return <div className={style.container}>
    <img src="/img.png" alt="profile-img" />

    <div className={style.userInfo}>
      <h1 className={style.name}>Sophie Bennett</h1>
      <p className={style.desc}>Product Designer who focuses on simplicity & usability.</p>
    </div>

    <div className={style.userStats}>
      <div className={style.stat}>
        <img className={style.stat__img} src="/avatar.png" alt="avatar" />
        <p>312</p>
      </div>
      <div className={style.stat}>
        <img className={style.stat__img} src="/icon2.svg" alt="avatar" />
        <p>312</p>
      </div>
      <button className={style.button}>Follow +</button>
    </div>
  </div >
}



