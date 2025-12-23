export default async function Page() {
    const res = await fetch("https://api.example.com/data");
    const data = await res.json();

    return (
        <div>
            <img src="/banner.png" />
            <h1>{data.title}</h1>
            <p>{data.desc}</p>
        </div>
    );
}
