import React from 'react';
import { useNavigation } from 'react-router';

const Loading = () => {
    const navigation = useNavigation();

    if (navigation.state === 'loading') {
        return (
            <div className='flex items-center justify-center min-h-screen'>
                <span className="loading loading-spinner text-secondary"></span>
            </div>
        );
    }
    
  return null;
};

export default Loading;