type ProfileCard={
    nama : string;
    alamat : string;
    hobi : string;
}

const ProfileCard = () => {
    const nama = "jon";
    const alamat = "garut";
    const hobi = "tidur";

    return (
        <div className="card">
            <p>Nama : {nama}</p>
            <p>Alamat : {alamat}</p>
            <p>Hobi : {hobi}</p>
        </div>
    )
}

export default ProfileCard