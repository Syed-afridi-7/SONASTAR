import React, { useState } from 'react';
import Modal from './Modal';
import { motion } from 'framer-motion';

const CoWorking = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        seats: '',
        email: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the data to a backend
        console.log('Form Submitted:', formData);
        alert('Thank you for your enquiry! We will get back to you soon.');
        setIsModalOpen(false);
        setFormData({ name: '', company: '', seats: '', email: '', phone: '' });
    };

    return (
        <section id="coworking" className="py-20 bg-gray-50 border-t border-gray-100 scroll-mt-20">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Co-Working Space</h2>
                    <p className="text-gray-600 leading-relaxed text-lg mb-8 max-w-2xl mx-auto">
                        SIF Co-Working provides a dynamic workspace solution for professionals seeking a collaborative and flexible environment.
                        Our state-of-the-art co-working spaces are thoughtfully designed to foster creativity and productivity,
                        offering amenities such as dedicated desks, private offices, and modern meeting rooms.
                    </p>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-flex items-center justify-center bg-primary text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-secondary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Looking for Co-working Space
                        <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                </motion.div>
            </div>

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Looking for Co-working Space"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company / Startup Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="Full Name of the Startup"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            name="company"
                            required
                            placeholder="Brief description about the startup"
                            rows="3"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            value={formData.company}
                            onChange={handleChange}
                        ></textarea>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Seats Required</label>
                            <input
                                type="number"
                                name="seats"
                                required
                                placeholder="Number of seats"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                value={formData.seats}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                placeholder="Phone Number"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Email Address"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-secondary transition-colors shadow-md mt-4"
                    >
                        Enquiry Us
                    </button>
                </form>
            </Modal>
        </section>
    );
};

export default CoWorking;
