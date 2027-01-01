type PageTitleProps = {
    title: string;
    subtitle: string;
};

export default function PageTitle({ title, subtitle }: PageTitleProps) {
    return (
        <>
            <h1 className="mt-10 text-3xl leading-tight font-extrabold text-white motion-safe:animate-fade-in-up md:text-5xl">{title}</h1>
            <p className="mt-3 text-zinc-400 md:text-lg">{subtitle}</p>
        </>
    );
}
