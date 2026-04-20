import React from 'react'

const Carousel = () => {
  return (
    <section class="row">
    <div class="col-md-12">
        {/* <!-- a division containing carousel content  --> */}
        <div class="carousel slide" id="mycarousel" data-bs-ride="carousel">
            {/* <!-- division containing images  --> */}
            <div class="carousel-inner">
                {/* <!-- div with image 1  --> */}
                <div class="carousel-item active">
                    <img src="images/slide3.jpg" alt="slide 3" width={1200} style={{height:"700px",objectFit:"cover"}}/>
                </div>

                {/* <!-- div with image 2  --> */}
                <div class="carousel-item ">
                    <img src="images/slide2.jpg" alt="slide 2" width={1200} style={{height:"700px",objectFit:"fit"}} />
                </div>

                {/* <!-- div with image 3  --> */}
                <div class="carousel-item ">
                    <img src="images/slide1.jpg" alt="slide 1" width={1200} style={{height:"700px",objectFit:"fill"}}/>
                </div>

                {/* <!-- div with image 4  --> */}
                <div class="carousel-item active">
                    <img src="images/mmmh.jpg" alt="mmmh" width={1200} style={{height:"700px",objectFit:"fill"}} />
                </div>

                {/* <!-- previous control  --> */}
                <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon bg-danger"></span>
                </a>
                {/* <!-- next control  --> */}
                <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                    <span class="carousel-control-next-icon bg-warning"></span>
                </a>
            </div>
        </div>
        </div>
        
</section>
  )
}

export default Carousel