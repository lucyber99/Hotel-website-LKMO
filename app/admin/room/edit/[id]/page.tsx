import { notFound } from 'next/navigation';
import EditRoom from "@components/admin/room/edit-room";
import { Suspense } from 'react';

const UpdateRoomPage = async ({
    params
}:{
    params:{id: string}
}) => {
    const roomId = params.id;
    if(!roomId) return notFound();
  return (
    <div className="max-w-screen-xl py-4 py16 mt-10 mx-auto">
        <Suspense fallback={<p>Loading...</p>}>
            <EditRoom roomId={roomId}/>
        </Suspense>
    </div>
  )
}

export default UpdateRoomPage