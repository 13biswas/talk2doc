import Link from "next/link";
import {DocCardProps} from "@/types";
import Image from "next/image";

const DocCard = ({ title, author, coverURL, slug }: DocCardProps) => {
    return (
        <Link href={`/docs/${slug}`}>
            <article className="doc-card">
                <figure className="doc-card-figure">
                    <div className="doc-card-cover-wrapper">
                        <Image src={coverURL} alt={title} width={133} height={200} className="doc-card-cover" />
                    </div>

                    <figcaption className="doc-card-meta">
                        <h3 className="doc-card-title">{title}</h3>
                        <p className="doc-card-author">{author}</p>
                    </figcaption>
                </figure>
            </article>
        </Link>
    )
}
export default DocCard
