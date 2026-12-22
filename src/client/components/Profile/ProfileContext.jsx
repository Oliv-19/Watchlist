import { createContext, useContext} from 'react';
import { useFilterMedia } from '../hooks/filterMedia';

const ProfileContext = createContext(null)

export const ProfileProvider = ({data, isLoading, children}) => {
    console.log(data);
    const filters = useFilterMedia(data)
    console.log(filters.media);
    
    return (
        <ProfileContext value={{
            ...filters,
            isLoading
            }}>
            {children}
        </ProfileContext>
    )
}

export const useProfileData = () => {
    const context = useContext(ProfileContext)
    return context
};