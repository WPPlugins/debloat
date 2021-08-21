<?php

namespace Sphere\Debloat\OptimizeCss;

/**
 * Add a few Google Font optimizations.
 * 
 * @author  asadkn
 * @since   1.0.0
 */
class GoogleFonts
{
	public $active = false;

	public function enable()
	{
		$this->active = true;
	}

	/**
	 * Add resource hints for preconnect and so on.
	 * 
	 * @param string $html Full DOM HTML.
	 * @return void
	 */
	public function add_hints($html)
	{
		if (!$this->active) {
			return $html;
		}

		// preconnect with dns-prefetch fallback for Firefox. Due to safari bug, can't be in same rel.
		$hint = '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />';
		$hint .= '<link rel="dns-prefetch" href="https://fonts.gstatic.com" />';

		$hint .= '<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin />';
		$hint .= '<link rel="dns-prefetch" href="https://fonts.googleapis.com" />';

		// Add in to head.
		$html = str_replace('<head>', '<head>' . $hint, $html);

		// No longer needed as preconnect's better and we always want to use https.
		$html = str_replace("<link rel='dns-prefetch' href='//fonts.googleapis.com' />", '', $html);

		return $html;
	}
}