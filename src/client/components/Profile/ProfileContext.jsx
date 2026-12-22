import { useState, createContext, useContext, useMemo} from 'react';
import { useDataInfo } from '../DataContext';
import { useFilterMedia } from '../hooks/filterMedia';

const ProfileContext = createContext(null)

export const ProfileProvider = ({data, isLoading, children}) => {
    // const {userMedia} = useDataInfo()
    const filters = useFilterMedia(data)
    
    
    return (
        <ProfileContext value={{
            ...filters
            }}>
            {children}
        </ProfileContext>
    )
}

export const useProfileData = () => {
    const context = useContext(ProfileContext)
    return context
};