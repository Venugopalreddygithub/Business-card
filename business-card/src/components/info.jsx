import venu_image from '../assets/venu_image.jpeg'

export default function Info() {
    return (
        <>
        <div className='image-container'>
            <img src={venu_image} className='image' alt="image" />
            <div className='info-content'>
                <h3 className='name'>Venu Gopal Reddy</h3>
                <p className='designation'>Frontend Developer</p>
                <span>venugopal website</span> <br />
                <button>
                    <i class="fa-sharp fa-solid fa-envelope"></i>
                    Email
                </button>
            </div>
        </div>
        </>
    )
}