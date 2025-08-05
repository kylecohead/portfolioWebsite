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
            I'm passionate about learning, engineering, fitness, and cooking, to name a few. 
            I enjoy solving complex problems, coding, pushing my body, andexperimenting in the kitchen.
          </p>
        </div>
        
        <div className="profile-section">
          <h3>Plans After Graduation</h3>
          <p>
            After graduation, I plan to travel, both to explore the world and to make connections for my career going forward. I'm particularly 
            interested in doing a brief stint of work at a ski resort.
            Shortly after, I would like to begin working for a tech or finance company where I can contribute 
            to innovative projects, and gain some experience in the working world.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile