import './Profile.css'

function Profile() {
  return (
    <div className="profile">
      <div className="profile-header">
        <div className="profile-photo">
          <img src="/profile-photo.jpg" alt="Kyle Cohead" />
        </div>
        <h2>Kyle Cohead</h2>
      </div>
      
      <div className="profile-content">
        <div className="profile-section">
          <h3>My Interests</h3>
          <p>
            I'm passionate about learning, fitness, and cooking, to name a few. 
            I enjoy solving complex problems, coding, and being creative. I also make
            an effort to push my body physically, whether it being on a bike, a trail, or in the pool. As a result
            of this, I've become quite conscious about what I put into my body, which is what sparked my interest in cooking.
          </p>
        </div>
        
        <div className="profile-section">
          <h3>Plans After Graduation</h3>
          <p>
            After graduation, I plan to travel, both to explore the world and to make connections for my career going forward. I'm particularly 
            interested in doing a brief stint of work at a ski resort in Colorado or California. I am undecided about
            when to do my masters, but it will be before I start working, or while I'm working. I hope
            to work for a US or UK based company, and first choice would be one that allows me to work from South Africa.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile