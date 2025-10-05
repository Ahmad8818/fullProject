import React from 'react'
import HomeSliderSection from '../Components/HomeSlide/HomeSliderSection'

const HomeSlidesPage = ({ onAddBannerClick }) => {
  return (
    <section className="space-y-6">
      {/* Page Title */}
      <h2 className="text-2xl font-bold text-gray-800">Home Slides</h2>

      {/* Slider Section */}
      <HomeSliderSection onAddBannerClick={onAddBannerClick} />
    </section>
  )
}

export default HomeSlidesPage
